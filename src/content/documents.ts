/**
 * Document checklists recovered from the original bvswamiandco.vercel.app site
 * and kept here as structured, typed data so every page can be generated and
 * maintained consistently.
 */

export type DocBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'list'; items: string[] };

export type DocCategory = 'Registration' | 'Filing';

export interface DocumentInfo {
  slug: string;
  shortTitle: string;
  category: DocCategory;
  title: string;
  blocks: DocBlock[];
}

export const documents: DocumentInfo[] = [
  {
    "slug": "esi",
    "shortTitle": "ESI Registration",
    "category": "Registration",
    "title": "Documents Required for ESIC Registration",
    "blocks": [
      {
        "type": "paragraph",
        "text": "The documents required while filling the ESIC online registration form are:"
      },
      {
        "type": "list",
        "items": [
          "Registration Certificate obtained either under the Factories Act or Shops and Establishment Act",
          "Certificate of incorporation of the establishment - Certificate of Company Registration in case of a company or Partnership deed in case of a partnership firm",
          "GST certificate of the establishment",
          "Memorandum of Association and Articles of Association of the company",
          "Address proof of the establishment - Utility bills (Electricity bill, gas connection bill or telephone bill not exceeding three months), Rental agreement or Property tax receipts of the land on which the establishment is situated",
          "A list of all the employees working in the establishment",
          "PAN Card of the business establishment and all employees",
          "The compensation details of all the employees",
          "A cancelled cheque of the bank account of the company",
          "List of directors of the company",
          "List of the shareholders of the company",
          "A register containing the attendance of the employees"
        ]
      }
    ]
  },
  {
    "slug": "pf",
    "shortTitle": "PF Registration",
    "category": "Registration",
    "title": "Documents Required for PF Registration",
    "blocks": [
      {
        "type": "list",
        "items": [
          "PAN Card of the Proprietor/Partner/Director",
          "Proof of address such as the Electricity Bill or Water Bill or Telephone Bill of the Registered Office (not older than 2 months)",
          "Aadhaar Card of Proprietor/Partner/Director",
          "Shop and Establishment Certificate/GST Certificate/ any License issued by the government for the establishment",
          "Digital Signature of the Proprietor/Partner/Director",
          "Cancelled Cheque or Bank Statement of Entity",
          "Hired/Rented/Leased Agreement, if any",
          "License Proof issued by the Identifier/Licensing Authority"
        ]
      }
    ]
  },
  {
    "slug": "ptr",
    "shortTitle": "Professional Tax (PTR) Registration",
    "category": "Registration",
    "title": "Documents Required for Professional Tax Registration",
    "blocks": [
      {
        "type": "paragraph",
        "text": "The following information and documents are required for professional tax registration in Karnataka is:"
      },
      {
        "type": "list",
        "items": [
          "Legal Name of Employer",
          "Permanent Account Number or Tax Deduction Account Number or Tax Collection Account Number of the Employer",
          "Trade Name, if any",
          "Constitution of Profession, Trade, etc",
          "Nature of the Profession, Trade, etc",
          "Full postal address and telephone Nos. of the main place of work",
          "Full postal address and telephone Nos. of the additional place/s of work",
          "Aadhaar No. of Authorised Signatory (Optional)",
          "Name of the Authorised Signatory",
          "Mobile No. of Authorised Signatory",
          "Status of person signing this form – Proprietor-1, Partner-2, Principal Officer-3, Agent-4, Manager-5, Director-6, Secretary-7, Others (specify)-8",
          "Photograph of Authorised Signatory",
          "Enrolment No. under Profession Tax Act",
          "Goods and Services Tax No. (GSTIN)",
          "KST/CST/Any other Registration or License Number",
          "Date of Commencement of Trade, Profession",
          "Number of Employees",
          "Scanned Documents : (1) - Photograph of Proprietor, Partner, Director, Authorised Person; (2) - Constitutions of Business: Registration of Incorporation, Deed of Partnership firm, Registration Certificate etc. as applicable; (3) - Proof of Principal Place of Business",
          "Consent (if option of verification by Aadhaar is exercised)"
        ]
      }
    ]
  },
  {
    "slug": "labour",
    "shortTitle": "Labour Registration",
    "category": "Registration",
    "title": "Documents Required for Labour Registration",
    "blocks": [
      {
        "type": "paragraph",
        "text": "The following documents required for labour license Registration application are:"
      },
      {
        "type": "list",
        "items": [
          "PAN Card of Applicant",
          "Aadhaar Card of Applicant",
          "GST Registration Certificate",
          "PF Certificate",
          "ESIC Certificate or WC Policy",
          "Mobile and Email id",
          "Labour Contract Copy / LOI / Agreement",
          "Form 3 (Central License) or Form 5 (State License)"
        ]
      }
    ]
  },
  {
    "slug": "shops",
    "shortTitle": "Shops & Establishments Registration",
    "category": "Registration",
    "title": "Documents Required for Shops & Establishments Registration",
    "blocks": [
      {
        "type": "paragraph",
        "text": "The following documents required for shops & establishments registration are:"
      },
      {
        "type": "subheading",
        "text": "For Sole Proprietorship"
      },
      {
        "type": "list",
        "items": [
          "PAN card",
          "Address proof (utility bill, rental agreement, etc.)",
          "Rental agreement (if applicable)",
          "Passport-sized photographs of the owner"
        ]
      },
      {
        "type": "subheading",
        "text": "For Partnership Firms"
      },
      {
        "type": "list",
        "items": [
          "PAN card of the firm",
          "Partnership deed",
          "Address proof of all partners",
          "Rental agreement",
          "Passport-sized photographs of all partners"
        ]
      },
      {
        "type": "subheading",
        "text": "For Private Limited Companies"
      },
      {
        "type": "list",
        "items": [
          "PAN card of the company",
          "Certificate of Incorporation",
          "MOA (Memorandum of Association) and AOA (Articles of Association)",
          "Address proof of directors",
          "Rental agreement",
          "Passport-sized photographs of all directors"
        ]
      }
    ]
  },
  {
    "slug": "gst",
    "shortTitle": "GST Registration",
    "category": "Registration",
    "title": "Documents Required for GST Registration",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Documents required for GST registration based on the business structure:"
      },
      {
        "type": "subheading",
        "text": "Proprietorship"
      },
      {
        "type": "list",
        "items": [
          "Aadhaar card of the owner",
          "Photograph of the owner (in JPEG format, maximum size – 100 KB)",
          "Bank account details",
          "Address proof"
        ]
      },
      {
        "type": "subheading",
        "text": "Partnership Firm / LLP"
      },
      {
        "type": "list",
        "items": [
          "PAN card of all partners (including managing partner and authorized signatory)",
          "Copy of partnership deed",
          "Photograph of all partners and authorised signatories (in JPEG format, maximum size – 100 KB)",
          "Address proof of partners (Passport, driving license, Voters identity card, Aadhaar card etc.)",
          "Aadhaar card of authorised signatory",
          "Proof of appointment of authorized signatory",
          "In the case of LLP, registration certificate / Board resolution of LLP",
          "Bank account details",
          "Address proof of principal place of business"
        ]
      },
      {
        "type": "subheading",
        "text": "HUF"
      },
      {
        "type": "list",
        "items": [
          "PAN card of HUF",
          "PAN card and Aadhaar card of Karta",
          "Photograph of the owner (in JPEG format, maximum size – 100 KB)",
          "Bank account details",
          "Address proof of principal place of business"
        ]
      },
      {
        "type": "subheading",
        "text": "Company (Public / Private / Indian / Foreign)"
      },
      {
        "type": "list",
        "items": [
          "PAN card of Company",
          "Certificate of incorporation given by Ministry of Corporate Affairs",
          "Memorandum of Association / Articles of Association",
          "PAN card and Aadhaar card of authorized signatory. The authorised signatory must be an Indian even in case of foreign companies/branch registration"
        ]
      },
      {
        "type": "heading",
        "text": "Documents required for GST registration based on the nature of business activity:"
      },
      {
        "type": "subheading",
        "text": "Normal Taxpayer Registration (including composition dealer, government departments and ISD registrations)"
      },
      {
        "type": "list",
        "items": [
          "PAN card of Company (only in case of Company)",
          "Certificate of incorporation given by Ministry of Corporate Affairs / Proof of constitution of business",
          "Memorandum of Association (MOA) / Articles of Association (AOA) (only in case of Company)",
          "PAN card and Aadhaar card of authorized signatory. The authorized signatory must be an Indian, even for foreign companies/branch registration.",
          "PAN card and address proof of all directors of the Company (partners in case of firm)",
          "Photograph of all directors and authorized signatory (in JPG format, maximum size – 100 KB)",
          "Board resolution appointing authorized signatory / Any other proof of appointment of authorized signatory (in JPEG format / PDF format, maximum size – 100 KB)",
          "Bank account details",
          "Address proof of principal place of business"
        ]
      },
      {
        "type": "subheading",
        "text": "GST Practitioner"
      },
      {
        "type": "list",
        "items": [
          "Photo of the applicant (in JPG format, maximum size – 100 KB)",
          "Address proof of place where professional practice takes place",
          "Proof of qualifying degree (Degree certificate)",
          "Pension certificate (only in case of retired Government officials)"
        ]
      },
      {
        "type": "subheading",
        "text": "TDS Registration"
      },
      {
        "type": "list",
        "items": [
          "Photo of drawing and disbursing officer (in JPG format, maximum size – 100 KB)",
          "PAN and TAN number of the person being registered",
          "Photo of authorized signatory (in JPG format, maximum size – 100 KB)"
        ]
      }
    ]
  },
  {
    "slug": "proprietorship",
    "shortTitle": "Proprietorship Registration",
    "category": "Registration",
    "title": "Documents Required for Proprietorship Registration",
    "blocks": [
      {
        "type": "paragraph",
        "text": "The following documents required for proprietorship registration are:"
      },
      {
        "type": "list",
        "items": [
          "Aadhaar Card of the proprietor.",
          "PAN card of the proprietor.",
          "Name and address of the business.",
          "Bank account in the name of the business.",
          "Registration under the Shop and Establishment Act of the respective state.",
          "Registration under GST, if the business turnover exceeds Rs. 20 lakhs."
        ]
      }
    ]
  },
  {
    "slug": "partnership",
    "shortTitle": "Partnership Registration",
    "category": "Registration",
    "title": "Documents Required for Partnership Registration",
    "blocks": [
      {
        "type": "paragraph",
        "text": "The documents required to be submitted to Registrar for registration of a partnership firm are:"
      },
      {
        "type": "list",
        "items": [
          "Application for registration of partnership (Form 1)",
          "Certified original copy of Partnership Deed",
          "Specimen of an affidavit certifying all the details mentioned in the partnership deed and documents are correct",
          "PAN card and address proof of the partners",
          "PAN card and address of the firm",
          "Proof of principal place of business of the firm (ownership documents or rental/lease agreement)",
          "NOC from the landlord"
        ]
      }
    ]
  },
  {
    "slug": "llp",
    "shortTitle": "LLP Registration",
    "category": "Registration",
    "title": "Documents Required for LLP Registration",
    "blocks": [
      {
        "type": "paragraph",
        "text": "The following documents required for LLP registration are:"
      },
      {
        "type": "subheading",
        "text": "For Partners / Promoters"
      },
      {
        "type": "list",
        "items": [
          "Copy of PAN",
          "Copy of Address proof – Aadhaar Card / Driving License / Passport / Voter ID",
          "One Photograph",
          "Copy of Bank Statement / Electricity Bill / Mobile Bill / Landline Telephone Bill"
        ]
      },
      {
        "type": "subheading",
        "text": "For LLP Address"
      },
      {
        "type": "list",
        "items": [
          "Proof of Registered Address – Sale Deed / Rental Agreement",
          "Copy of Utility bill – (EB, Telephone Bill, Property Tax Receipt, Water Tax Bill) for proposed company address not older than 2 months",
          "NOC from owner / occupier of the property to use the premises as registered office"
        ]
      }
    ]
  },
  {
    "slug": "opc",
    "shortTitle": "One Person Company (OPC) Registration",
    "category": "Registration",
    "title": "Documents Required for One Person Company Registration",
    "blocks": [
      {
        "type": "paragraph",
        "text": "We have to prepare the following documents which are required to be submitted to the ROC:"
      },
      {
        "type": "list",
        "items": [
          "The Memorandum of Association (MoA) which are the objects to be followed by the Company or stating the business for which the company is going to be incorporated.",
          "The Articles of the Association (AoA) lays down the by-laws on which the company will operate.",
          "Since there are only 1 Director and a member, a nominee on behalf of such a person has to be appointed because in case he becomes incapacitated or dies and cannot perform his duties the nominee will perform on behalf of the director and take his place. His consent in Form INC – 3 will be taken along with his PAN card and Aadhaar Card.",
          "Proof of the Registered office of the proposed Company along with the proof of ownership and a NOC from the owner.",
          "Declaration and Consent of the proposed Director of Form INC -9 and DIR – 2 respectively.",
          "A declaration by the professional certifying that all compliances have been made."
        ]
      }
    ]
  },
  {
    "slug": "private-limited",
    "shortTitle": "Private Limited Company Registration",
    "category": "Registration",
    "title": "Documents Required for Private Limited Company Registration",
    "blocks": [
      {
        "type": "paragraph",
        "text": "The following documents required for private limited company registration are:"
      },
      {
        "type": "subheading",
        "text": "For Indian Nationals"
      },
      {
        "type": "list",
        "items": [
          "Self-attested PAN card copy",
          "Passport-sized photo",
          "Aadhaar Card",
          "Proof of identity",
          "Address proof"
        ]
      },
      {
        "type": "subheading",
        "text": "For Foreign Nationals"
      },
      {
        "type": "list",
        "items": [
          "Notarized documents",
          "Passport-sized photo",
          "Passport",
          "Address proof"
        ]
      },
      {
        "type": "subheading",
        "text": "Registered Office Documents"
      },
      {
        "type": "list",
        "items": [
          "Proof of business address",
          "Copy of the rent agreement (if applicable)",
          "Owner's no objection certificate"
        ]
      }
    ]
  },
  {
    "slug": "ie-code",
    "shortTitle": "Import Export Code (IEC) Registration",
    "category": "Registration",
    "title": "Documents Required for Import Export Code Registration",
    "blocks": [
      {
        "type": "paragraph",
        "text": "For IE code registration, the following documents are required:"
      },
      {
        "type": "list",
        "items": [
          "Individual’s, firm’s or company’s copy of PAN Card.",
          "Proprietor’s voter ID, Aadhaar card or passport copy.",
          "Proof of establishment, incorporation or registration of the partnership, society, proprietorship firm, company, HUF, etc.",
          "Proof of address of business premise, such as sale deed, lease deed, rent agreement or utility bills (electricity bill, telephone bill or mobile bill).",
          "Individual’s or company’s or firm’s cancelled cheque copies of current bank accounts.",
          "A self-addressed envelope for delivery of IEC certificate by registered post."
        ]
      }
    ]
  },
  {
    "slug": "lei",
    "shortTitle": "Legal Entity Identifier (LEI) Registration",
    "category": "Registration",
    "title": "Documents Required for Legal Entity Identifier Registration",
    "blocks": [
      {
        "type": "paragraph",
        "text": "The following documents required for legal entity identifier registration are:"
      },
      {
        "type": "subheading",
        "text": "Partnership"
      },
      {
        "type": "list",
        "items": [
          "GST Certificate",
          "Partnership Deed AND PAN",
          "IEC",
          "UDYAM (Mandatory if Partnership Deed is provided)"
        ]
      },
      {
        "type": "subheading",
        "text": "Private Limited / Limited / LLP"
      },
      {
        "type": "list",
        "items": [
          "Certificate of Incorporation",
          "GST Certificate",
          "IEC Certificate (Any One)"
        ]
      },
      {
        "type": "subheading",
        "text": "Trust"
      },
      {
        "type": "list",
        "items": [
          "GST Certificate & PAN",
          "Trust Deed & PAN",
          "NGO Darpan (Any One)"
        ]
      },
      {
        "type": "subheading",
        "text": "Society / NGO / Foundation / AOP / Academic Institution"
      },
      {
        "type": "list",
        "items": [
          "GST Certificate & PAN",
          "NGO Darpan Certificate",
          "UDYAM Certificate & Bye Laws"
        ]
      },
      {
        "type": "subheading",
        "text": "Bank"
      },
      {
        "type": "list",
        "items": [
          "GST Certificate & PAN",
          "RBI License with Board Resolution & PAN"
        ]
      },
      {
        "type": "subheading",
        "text": "Sole Proprietorship"
      },
      {
        "type": "list",
        "items": [
          "GST Certificate",
          "IEC",
          "UDYAM Certificate (all pages) (any one)"
        ]
      },
      {
        "type": "subheading",
        "text": "HUF (Hindu Undivided Family)"
      },
      {
        "type": "list",
        "items": [
          "GST Certificate & PAN",
          "UDYAM Certificate & Member List"
        ]
      },
      {
        "type": "subheading",
        "text": "Fund / Scheme"
      },
      {
        "type": "list",
        "items": [
          "Deed & Board Resolution & PAN"
        ]
      },
      {
        "type": "subheading",
        "text": "Others"
      },
      {
        "type": "list",
        "items": [
          "GST Certificate",
          "Partnership Deed AND PAN",
          "IEC",
          "UDYAM (Mandatory if Partnership Deed is provided)"
        ]
      }
    ]
  },
  {
    "slug": "income-filing",
    "shortTitle": "Income Tax Return (ITR) Filing",
    "category": "Filing",
    "title": "Documents required for Income Tax Filing",
    "blocks": [
      {
        "type": "paragraph",
        "text": "The documents required while filing income taxes are:"
      },
      {
        "type": "subheading",
        "text": "For Salaried Employees"
      },
      {
        "type": "list",
        "items": [
          "PAN, Aadhaar card, Form-16 (Part A and B), and month-wise salary slips.",
          "Disclose all taxable allowances and exemptions (e.g., HRA, LTA)."
        ]
      },
      {
        "type": "subheading",
        "text": "For Income from House Property"
      },
      {
        "type": "list",
        "items": [
          "Rental income details, tenant info (PAN/Aadhaar), property address, co-owner details.",
          "Interest certificate for loans, including pre-construction interest and municipal tax receipts."
        ]
      },
      {
        "type": "subheading",
        "text": "For Capital Gains"
      },
      {
        "type": "list",
        "items": [
          "Documents for sale/purchase of immovable property (deeds, cost details, buyer details).",
          "For mutual funds/equity shares: capital gain statements from CAMs/Kfintech or your broker.",
          "Supporting documents for any exemptions under Section 54 or 54EC."
        ]
      },
      {
        "type": "subheading",
        "text": "For Interest Income"
      },
      {
        "type": "list",
        "items": [
          "Bank statements for savings account interest, FD interest statements, TDS certificates.",
          "Savings account interest is eligible for deduction under Section 80TTA (up to ₹10,000)."
        ]
      },
      {
        "type": "subheading",
        "text": "Form 26AS and AIS/TIS"
      },
      {
        "type": "list",
        "items": [
          "Form 26AS provides tax deducted and paid details.",
          "AIS provides a detailed summary of your financial transactions like interest, dividends, and stock market transactions."
        ]
      },
      {
        "type": "subheading",
        "text": "Section 80 Investments"
      },
      {
        "type": "list",
        "items": [
          "Documents for investments in PPF, NSC, ULIPs, ELSS, LIC for tax-saving deductions under Section 80C."
        ]
      },
      {
        "type": "subheading",
        "text": "Documents for Claiming Deductions"
      },
      {
        "type": "list",
        "items": [
          "Documents for provident fund contributions, tuition fees, life insurance premiums, home loan principal repayment, and investments in ELSS/mutual funds."
        ]
      }
    ]
  }
];

export const getDocument = (slug: string) => documents.find((doc) => doc.slug === slug);
