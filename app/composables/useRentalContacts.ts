export interface Contact {
  id: string;
  media_name: string;
  uri_media: string;
}

export interface ContactsResponse {
  data: Contact[];
  message: string;
}

export const useRentalContacts = () => {
  const config = useRuntimeConfig();
  const domain = config.public.domain;

  const contacts = useState<Contact[]>('rental_contacts', () => []);
  const pending = useState<boolean>('rental_contacts_pending', () => false);
  const error = useState<Error | null>('rental_contacts_error', () => null);


  const getContacts = async (): Promise<Contact[]> => {
    if (contacts.value.length > 0 || pending.value) {
      return contacts.value;
    }

    try {
      pending.value = true;
      error.value = null;

      const baseUrl = (domain || '').toString().replace(/\/+$/, '');
      const response = await $fetch<ContactsResponse>(`${baseUrl}/rental-contacts`);
      if (response?.data) {
        contacts.value = response.data;
      }
    } catch (err: any) {
      error.value = err;
      console.error('[useRentalContacts] Error fetching contacts:', err);
    } finally {
      pending.value = false;
    }

    return contacts.value;
  };

  const allContacts = computed<Contact[]>(() => contacts.value);

  const whatsappContact = computed<Contact | undefined>(() => {
    return contacts.value.find((contact) => {
      const name = contact.media_name?.toLowerCase() || '';
      return name.includes('whatsapp') || name.trim() === 'wa';
    });
  });

  const whatsappUri = computed<string>(() => {
    return whatsappContact.value?.uri_media || '';
  });

  return {
    contacts,
    allContacts,
    whatsappContact,
    whatsappUri,
    pending,
    error,
    getContacts,
  };
};
