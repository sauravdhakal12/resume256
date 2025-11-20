import * as React from 'react';
import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Link,
  Button,
  Hr,
} from '@react-email/components';

interface AlphaAccessVerificationEmailProps {
  verificationLink: string;
}

export const AlphaAccessVerificationEmail = ({
  verificationLink,
}: AlphaAccessVerificationEmailProps) => {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          <Section style={box}>
            <Text style={heading}>Verify Your Alpha Access Request</Text>

            <Text style={paragraph}>
              Thank you for your interest in Resume256! We received your request for alpha access.
            </Text>
            
            <Text style={paragraph}>
              To verify your email address and complete your request, please click the button below:
            </Text>
            
            <Button style={button} href={verificationLink}>
              Verify Email Address
            </Button>
            
            <Text style={paragraph}>
              Or copy and paste this link into your browser:
            </Text>
            
            <Text style={link}>
              <Link href={verificationLink}>{verificationLink}</Link>
            </Text>
            
            <Hr style={hr} />
            
            <Text style={footer}>
              This verification link will expire in 24 hours.
            </Text>
            
            <Text style={footer}>
              If you didn&apos;t request alpha access to Resume256, you can safely ignore this email.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default AlphaAccessVerificationEmail;

// Styles
const main = {
  backgroundColor: '#f6f9fc',
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: '#ffffff',
  margin: '0 auto',
  padding: '20px 0 48px',
  marginBottom: '64px',
};

const box = {
  padding: '0 48px',
};

const heading = {
  fontSize: '24px',
  fontWeight: 'bold',
  textAlign: 'center' as const,
  margin: '30px 0',
  color: '#1a1a1a',
};

const paragraph = {
  fontSize: '16px',
  lineHeight: '26px',
  color: '#525252',
  margin: '16px 0',
};

const button = {
  backgroundColor: '#2563eb',
  borderRadius: '6px',
  color: '#fff',
  fontSize: '16px',
  fontWeight: 'bold',
  textDecoration: 'none',
  textAlign: 'center' as const,
  display: 'block',
  padding: '12px 20px',
  margin: '24px 0',
};

const link = {
  fontSize: '14px',
  color: '#2563eb',
  wordBreak: 'break-all' as const,
  margin: '16px 0',
};

const hr = {
  borderColor: '#e6ebf1',
  margin: '32px 0',
};

const footer = {
  color: '#8898aa',
  fontSize: '14px',
  lineHeight: '20px',
  margin: '8px 0',
};

