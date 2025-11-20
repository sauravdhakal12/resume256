import * as React from 'react';
import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Link,
  Hr,
} from '@react-email/components';

interface AlphaAccessNotificationEmailProps {
  email: string;
  verifiedAt: string;
}

export const AlphaAccessNotificationEmail = ({
  email,
  verifiedAt,
}: AlphaAccessNotificationEmailProps) => {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          <Section style={box}>
            <Text style={heading}>New Alpha Access Request</Text>
            
            <Text style={paragraph}>
              A new user has verified their email and requested alpha access to Resume256.
            </Text>
            
            <Hr style={hr} />

            <Text style={label}>Email:</Text>
            <Text style={value}>
              <Link href={`mailto:${email}`}>{email}</Link>
            </Text>

            <Text style={label}>Verified At:</Text>
            <Text style={value}>{verifiedAt}</Text>

            <Hr style={hr} />
            
            <Text style={paragraph}>
              <strong>Next Steps:</strong>
            </Text>
            
            <Text style={listItem}>
              1. Review the request details above
            </Text>
            <Text style={listItem}>
              2. Create a Stack Auth user account for this email
            </Text>
            <Text style={listItem}>
              3. Send them the approval email with sign-in instructions
            </Text>
            
            <Text style={footer}>
              This is an automated notification from Resume256.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default AlphaAccessNotificationEmail;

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

const label = {
  fontSize: '14px',
  fontWeight: 'bold',
  color: '#1a1a1a',
  margin: '16px 0 4px 0',
};

const value = {
  fontSize: '16px',
  lineHeight: '24px',
  color: '#525252',
  margin: '0 0 16px 0',
  padding: '12px',
  backgroundColor: '#f6f9fc',
  borderRadius: '4px',
};

const listItem = {
  fontSize: '16px',
  lineHeight: '26px',
  color: '#525252',
  margin: '8px 0',
  paddingLeft: '16px',
};

const hr = {
  borderColor: '#e6ebf1',
  margin: '32px 0',
};

const footer = {
  color: '#8898aa',
  fontSize: '14px',
  lineHeight: '20px',
  margin: '24px 0 8px 0',
};

