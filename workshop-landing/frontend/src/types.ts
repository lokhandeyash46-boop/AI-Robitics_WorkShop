export interface RegistrationPayload {
  name: string
  email: string
  phone: string
}

export interface FormErrors {
  name?: string
  email?: string
  phone?: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface DetailItem {
  label: string
  value: string
  icon: 'age' | 'duration' | 'mode' | 'fee' | 'date'
}
