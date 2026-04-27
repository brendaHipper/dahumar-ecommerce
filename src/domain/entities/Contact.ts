export interface Contact {
    contactId: string;
    name: string;
    phone: string;
    message: string;
    type: ContactType;
    creationDate: Date;
    updateDate: Date;
}

export type ContactType = 'CLIENTE_FINAL' | 'DISTRIBUIDOR' | 'PROVEEDOR';