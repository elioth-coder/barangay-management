<?php

namespace App\Http\Controllers;

use App\Models\Certificates;
use App\Models\Purpose;
use App\Models\Resident;
use App\Models\Transaction;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Response;
use Illuminate\Support\Str;
use PhpOffice\PhpWord\TemplateProcessor;

class RequestController extends Controller
{
    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'resident_id' => 'required|exists:residents,id',
                'quantity' => 'required|integer',
                'purpose' => 'required|string',
                'specify' => 'nullable|string',
                'certificate_id' => 'required|exists:certificates,id',
                'certificate_name' => 'required|string',
            ]);

            $transaction = Transaction::create([
                'resident_id' => $validated['resident_id'],
                'quantity' => $validated['quantity'],
                'purpose' => $validated['purpose'] === 'Others' ? $validated['specify'] : $validated['purpose'],
                'certificate_name' => $validated['certificate_name'],
            ]);

            if ($request->purpose == 'Others') {
                $purpose = Purpose::firstOrCreate(
                    ['name' => $request->specify]
                );
            }

            $resident = Resident::findOrFail($validated['resident_id']);
            $certificate = Certificates::findOrFail($validated['certificate_id']);

            $currentDate = Carbon::now()->format('F j, Y');
            $year = Carbon::now()->year;
            $month = Carbon::now()->format('F');
            $day = Carbon::now()->format('d');

            $templatePath = storage_path("app/public/{$certificate->file}");
            if (!file_exists($templatePath)) {
                Log::error("Template file not found at path: {$templatePath}");

                return response()->json(['error' => 'Certificate template not found.'], 404);
            }

            $months = [
                '',
                'Enero',
                'Pebrero',
                'Marso',
                'Abril',
                'Mayo',
                'Hunyo',
                'Hulyo',
                'Agosto',
                'Setyembre',
                'Oktubre',
                'Nobyembre',
                'Disyembre',
            ];

            $templateProcessor = new TemplateProcessor($templatePath);
            $templateProcessor->setValue('resident_name', "{$resident->first_name} {$resident->middle_name} {$resident->last_name}");
            $templateProcessor->setValue('age', Carbon::parse($resident->birthdate)->age);
            $templateProcessor->setValue('gender', $resident->sex);
            $templateProcessor->setValue('address', $resident->present_address);
            $templateProcessor->setValue('birthday', $resident->birthdate);
            $templateProcessor->setValue('birthplace', $resident->permanent_address);
            $templateProcessor->setValue('civil_status', $resident->civil_status);
            $templateProcessor->setValue('purpose', $request->input('purpose'));
            $templateProcessor->setValue('month', $months[now()->month]);
            $templateProcessor->setValue('day', now()->day);
            $imagePath = storage_path("app/public/{$resident->image}");

            $templateProcessor->setImageValue('img', [
                'path' => $imagePath,
                'width' => 150,
                'height' => 150,
                'ratio' => false,
            ]);

            $uuid = Str::uuid();
            $wordPath = sys_get_temp_dir()."/$uuid.docx";
            $templateProcessor->saveAs($wordPath);

            // libre office path
            // $libreOfficePath = '"C:\Program Files\LibreOffice\program\soffice.exe"';
            $libreOfficePath = '/Applications/LibreOffice.app/Contents/MacOS/soffice';
            $outputDir = sys_get_temp_dir();

            $command = "$libreOfficePath --headless --convert-to pdf \"$wordPath\" --outdir \"$outputDir\"";

            exec($command.' 2>&1', $output, $code);

            $filenameWithoutExtension = pathinfo($wordPath, PATHINFO_FILENAME);
            $pdfPath = $outputDir.'/'.$filenameWithoutExtension.'.pdf';

            if ($code !== 0 || !file_exists($pdfPath)) {
                Log::error('LibreOffice conversion failed', [
                    'command' => $command,
                    'output' => $output,
                    'exit_code' => $code,
                    'expected_pdf_path' => $pdfPath,
                ]);

                return response()->json(['error' => 'Failed to convert document to PDF.'], 500);
            }

            $pdfContent = file_get_contents($pdfPath);
            unlink($wordPath);
            unlink($pdfPath);

            return Response::make($pdfContent, 200, [
                'Content-Type' => 'application/pdf',
                'Content-Disposition' => 'attachment; filename="certificate.pdf"',
            ]);
        } catch (\Throwable $e) {
            Log::error('Transaction store failed', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
                'request_data' => $request->all(),
            ]);

            return response()->json(['error' => 'An unexpected error occurred.'], 500);
        }
    }
}
