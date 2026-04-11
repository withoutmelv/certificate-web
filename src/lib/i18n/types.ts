export type Locale = "en" | "zh";

export type Messages = {
  meta: {
    appTitle: string;
    appDescription: string;
  };
  shared: {
    language: {
      english: string;
      chinese: string;
      switchLabel: string;
    };
    actions: {
      add: string;
      applyFilters: string;
      archive: string;
      back: string;
      backToHome: string;
      cancel: string;
      delete: string;
      edit: string;
      invalidate: string;
      markValid: string;
      next: string;
      previous: string;
      reset: string;
      revoke: string;
      save: string;
      saving: string;
      search: string;
      signIn: string;
      signingIn: string;
      signOut: string;
      suspend: string;
      view: string;
    };
    statuses: {
      valid: string;
      expired: string;
      revoked: string;
      suspended: string;
    };
    labels: {
      certificateNo: string;
      certificateType: string;
      expiryDate: string;
      holder: string;
      issuedDate: string;
      issuer: string;
      noExpiry: string;
      notes: string;
      status: string;
      attachment: string;
      holderName: string;
      searchCertificates: string;
      sortCertificates: string;
      filterByStatus: string;
    };
    errors: {
      duplicateCertificate: string;
      genericSave: string;
      invalidCredentials: string;
      nameRequired: string;
      noResults: string;
      uploadFailed: string;
    };
  };
  public: {
    shell: {
      wordmark: string;
    };
    home: {
      eyebrow: string;
      title: string;
      description: string;
      inputPlaceholder: string;
      submit: string;
      trustPublicTitle: string;
      trustPublicBody: string;
      trustStatusTitle: string;
      trustStatusBody: string;
      trustAdminTitle: string;
      trustAdminBody: string;
      companyEyebrow: string;
      companyTitle: string;
      companyDescription: string;
      partnersEyebrow: string;
      partnersTitle: string;
      partnersDescription: string;
      partners: Array<{
        name: string;
        category: string;
        description: string;
      }>;
    };
    notFound: {
      eyebrow: string;
      title: string;
      body: string;
      action: string;
    };
    result: {
      intro: string;
    };
  };
  admin: {
    nav: {
      overview: string;
      certificates: string;
      settings: string;
    };
    login: {
      eyebrow: string;
      title: string;
      hint: string;
      email: string;
      password: string;
      submit: string;
      submitting: string;
    };
    dashboard: {
      eyebrow: string;
      title: string;
      description: string;
      total: string;
      valid: string;
      expiringSoon: string;
      flagged: string;
      recentlyUpdated: string;
      noExpiringSoon: string;
    };
    certificates: {
      eyebrow: string;
      title: string;
      addCertificate: string;
      newRecord: string;
      newTitle: string;
      pageSize: string;
      editRecord: string;
      noResultsTitle: string;
      noResultsBody: string;
      allStatuses: string;
      sortRecentlyUpdated: string;
      sortExpirySoonest: string;
      sortExpiryLatest: string;
      actions: string;
    };
    settings: {
      eyebrow: string;
      title: string;
      description: string;
      certificateTypes: string;
      issuers: string;
      addType: string;
      addIssuer: string;
      availableTypes: string;
      availableIssuers: string;
      typePlaceholder: string;
      issuerPlaceholder: string;
      maintainReferenceData: string;
    };
    form: {
      certificateNumber: string;
      holderName: string;
      certificateType: string;
      issuer: string;
      status: string;
      issuedDate: string;
      expiryDate: string;
      attachment: string;
      notes: string;
      currentAttachment: string;
      save: string;
      saving: string;
    };
  };
};
