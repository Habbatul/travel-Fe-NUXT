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
  const domain = (config.public.domain || '').toString().replace(/\/+$/, '');

  const { data: contactsData, pending, error, refresh } = useAsyncData<Contact[]>(
    'rental_contacts',
    async () => {
      if (!domain) return [];
      try {
        const response = await $fetch<ContactsResponse>(`${domain}/rental-contacts`);
        return response?.data || [];
      } catch (err) {
        console.error('[useRentalContacts] Error fetching contacts:', err);
        return [];
      }
    },
    {
      default: () => [],
      lazy: false
    }
  );

  const contacts = computed<Contact[]>(() => contactsData.value || []);
  const allContacts = computed<Contact[]>(() => contactsData.value || []);

  const whatsappContact = computed<Contact | undefined>(() => {
    return allContacts.value.find((contact) => {
      const name = contact.media_name?.toLowerCase() || '';
      return name.includes('whatsapp') || name.trim() === 'wa';
    });
  });

  const whatsappUri = computed<string>(() => {
    return whatsappContact.value?.uri_media || '';
  });

  const getContacts = async (): Promise<Contact[]> => {
    if (contactsData.value && contactsData.value.length > 0) {
      return contactsData.value;
    }
    await refresh();
    return contactsData.value || [];
  };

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
