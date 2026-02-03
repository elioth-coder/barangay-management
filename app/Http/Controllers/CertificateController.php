<?php

namespace App\Http\Controllers;

use App\Models\CertificateList;
use App\Models\Certificates;
use App\Models\Purpose;
use App\Models\Resident;
use App\Models\Transaction;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Response;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use PhpOffice\PhpWord\TemplateProcessor;

class CertificateController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->input('search');

        $residentData = Resident::query()
            ->when($search, function ($query, $search) {
                $query->where('first_name', 'like', "%{$search}%")
                    ->orWhere('middle_name', 'like', "%{$search}%")
                    ->orWhere('last_name', 'like', "%{$search}%")
                    ->orWhere('present_address', 'like', "%{$search}%");
            })
            ->paginate(20)
            ->withQueryString();

        $search = $request->input('searchHistory');

        $transaction = Transaction::with(['resident'])
            ->when($search, function ($query, $search) {
                $query->whereHas('resident', function ($q) use ($search) {
                    $q->where('first_name', 'like', "%$search%")
                    ->orWhere('last_name', 'like', "%$search%");
                });
            })
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return Inertia::render('Certificate/ManageCertificate', [
            'residentData' => $residentData,
            'search' => $search,
            'certification' => Certificates::select('id', 'name')->get(),
            'history' => $transaction,
            'purpose' => Purpose::all(),
            'certificateList' => CertificateList::all(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'specify' => 'nullable|string|max:255',
            'file' => 'required|file|mimes:docx|max:5120',
        ]);

        if ($request->name == 'Others') {
            $purpose = CertificateList::firstOrCreate(
                ['name' => $validated['specify']]
            );
        }

        $filePath = $request->file('file')->store('certificates', 'public');

        $certificate = new Certificates();
        $certificate->name = $validated['name'] == 'Others' ? $validated['specify'] : $validated['name'];
        $certificate->file = $filePath;
        $certificate->save();

        return response()->json([
            'message' => 'Certificate template uploaded successfully.',
            'data' => $certificate,
        ], 201);
    }

    public function certificateList()
    {
        return response(Certificates::all());
    }

    public function destroy($id)
    {
        $certificate = Certificates::find($id);

        if (!$certificate) {
            return response()->json(['message' => 'Certificate not found.'], 404);
        }

        if ($certificate->file && Storage::disk('public')->exists($certificate->file)) {
            Storage::disk('public')->delete($certificate->file);
        }

        $certificate->delete();

        return response()->json(['message' => 'Certificate deleted successfully.']);
    }

    public function preview(Request $request)
    {
        try {
            // $validated = $request->validate([
            //     'name' => 'required|string|max:255',
            //     'file' => 'required|file|mimes:docx|max:5120',
            // ]);

            $filePath = $request->file('file')->store('certificates', 'public');

            $templatePath = storage_path("app/public/{$filePath}");

            if (!file_exists($templatePath)) {
                Log::error("Template file not found at path: {$templatePath}");

                return response()->json(['error' => 'Certificate template not found.'], 404);
            }

            $currentDate = Carbon::now()->format('F j, Y');
            $year = Carbon::now()->year;
            $month = Carbon::now()->format('F');
            $day = Carbon::now()->format('d');

            $templateProcessor = new TemplateProcessor($templatePath);

            $templateProcessor->setValue('resident_name', 'John Doeeee');
            $templateProcessor->setValue('age', '23');
            $templateProcessor->setValue('gender', 'Male');
            $templateProcessor->setValue('address', '#2324, Concepcion General Tinio');
            $templateProcessor->setValue('date', $currentDate);
            $templateProcessor->setValue('day', $day);
            $templateProcessor->setValue('month', $month);
            $templateProcessor->setValue('year', $year);

            $uuid = Str::uuid()->toString();
            $tempDir = sys_get_temp_dir();
            $wordTempPath = $tempDir.DIRECTORY_SEPARATOR."{$uuid}.docx";
            $templateProcessor->saveAs($wordTempPath);

            // $libreOfficePath = '"C:\Program Files\LibreOffice\program\soffice.exe"';
            $libreOfficePath = '/Applications/LibreOffice.app/Contents/MacOS/soffice';

            $command = "$libreOfficePath --headless --convert-to pdf \"$wordTempPath\" --outdir \"$tempDir\"";
            exec($command . ' 2>&1', $output, $exitCode);


            $pdfTempPath = $tempDir.DIRECTORY_SEPARATOR."{$uuid}.pdf";

            if ($exitCode !== 0 || !file_exists($pdfTempPath)) {
                Log::error('LibreOffice conversion failed', [
                    'command' => $command,
                    'output' => $output,
                    'exit_code' => $exitCode,
                    'expected_pdf_path' => $pdfTempPath,
                ]);

                if (file_exists($wordTempPath)) {
                    unlink($wordTempPath);
                }
                if (file_exists($pdfTempPath)) {
                    unlink($pdfTempPath);
                }

                return response()->json(['error' => 'Failed to convert document to PDF.'], 500);
            }

            $pdfContent = file_get_contents($pdfTempPath);

            unlink($wordTempPath);
            unlink($pdfTempPath);

            if (file_exists($templatePath)) {
                unlink($templatePath);
            }

            return Response::make($pdfContent, 200, [
                'Content-Type' => 'application/pdf',
                'Content-Disposition' => 'attachment; filename="certificate.pdf"',
            ]);
        } catch (\Throwable $e) {
            Log::error('Preview generation failed', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
                'request_data' => $request->all(),
            ]);

            return response()->json(['error' => 'An unexpected error occurred.'], 500);
        }
    }
}
