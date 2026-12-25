import type { ReactNode, SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      {children}
    </svg>
  );
}

/* Icons below follow the approved preview's stroke icon set. */

export const HomeIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10" />
  </Icon>
);

export const PinIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M12 21s-7-6-7-11.5a7 7 0 0114 0C19 15 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </Icon>
);

export const MapPinIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M12 21s-7-6-7-11.5a7 7 0 0114 0C19 15 12 21 12 21zM12 8v3" />
  </Icon>
);

export const WhatsAppIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M4 20l1.3-4A8.5 8.5 0 1112 20.5a8.6 8.6 0 01-4-1z" />
  </Icon>
);

export const PhoneIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" />
  </Icon>
);

export const MailIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
  </Icon>
);

export const ClockIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2" />
  </Icon>
);

export const ArrowRightIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </Icon>
);

export const RegistrationIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 14l2 2 4-4" />
  </Icon>
);

export const FilingIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M4 6h6l2 2h8v11H4zM12 17v-6m-3 3l3-3 3 3" />
  </Icon>
);

export const FinancialIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M3 9l9-5 9 5M5 10v8m5-8v8m4-8v8m5-8v8M3 20h18" />
  </Icon>
);

export const FileTextIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h6M9 16h6" />
  </Icon>
);

export const CheckIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M5 12l4 4L19 6" />
  </Icon>
);
