export type BookingRequest = {
  name: string;
  email: string;
  phone_number: string;
  instagram_handle?: string;
  wedding_date_time?: Date;
  ready_by_time?: string;
  getting_ready_location?: string;
  services?: string[];
  additional_notes?: string;
  created_at: Date;
  completed_at?: Date;
  deleted_at?: Date;
};
