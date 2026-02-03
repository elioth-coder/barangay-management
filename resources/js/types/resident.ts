export type Resident = {
    id: number | string | null,
    first_name: string,
    middle_name?: string | null,
    last_name: string,
    sex: string,
    birthdate: string,
    religion?: string | null,
    suffix?: string | null,
    civil_status: string,
    employment_status: string,
    occupation?: string | null,
    monthly_salary?: string | null,
    email?: string | null,
    permanent_address: string,
    present_address: string,
    contact_number: string,
    image: File | string | null
};

type LinkType = {
  url: string | null;
  label: string;
  active: boolean;
};

interface Paginated<T> {
  data: T[];
  current_page: number;
  last_page: number;
  from: number;
  to: number;
  total: number;
  links: LinkType[];
}

type Purpose = {
  name: string;
};

export type ResidentProps = {
    // residentData: Resident[],
      residentData: Paginated<Resident>;
    search: string,
    certification: any[],
    history: any[],
    purpose: Purpose[],
    certificateList: any[],
    barangayName: any
};


export interface FormState {
    id: number | null | string,
    first_name: string,
    middle_name?: string,
    last_name: string,
    suffix?: string,
    sex: string,
    birthdate: string,
    civil_status: string,
    religion?: string,

    employment_status: string,
    occupation?: string,
    monthly_salary?: string,

    email?: string,
    contact_number: string,
    permanent_address: string,
     present_address: string,

    image?: File | null | string
}
