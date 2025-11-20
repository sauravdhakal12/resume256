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

interface AlphaAccessApprovedEmailProps {
  name: string;
  signInLink: string;
}

export const AlphaAccessApprovedEmail = ({
  name,
  signInLink,
}: AlphaAccessApprovedEmailProps) => {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          <Section style={box}>
            <Text style={heading}>🎉 Welcome to Resume256 Alpha!</Text>
            
            <Text style={paragraph}>Hi {name},</Text>
            
            <Text style={paragraph}>
              Great news! Your alpha access request has been approved. You now have access to Resume256.
            </Text>
            
            <Text style={paragraph}>
              <strong>What&apos;s next?</strong>
            </Text>
            
            <Text style={listItem}>
              1. Click the button below to sign in
            </Text>
            <Text style={listItem}>
              2. Use the &quot;Forgot Password&quot; option to set your password
            </Text>
            <Text style={listItem}>
              3. Start creating your encrypted resume!
            </Text>
            
            <Button style={button} href={signInLink}>
              Sign In to Resume256
            </Button>
            
            <Text style={paragraph}>
              Or copy and paste this link into your browser:
            </Text>
            
            <Text style={link}>
              <Link href={signInLink}>{signInLink}</Link>
            </Text>
            
            <Hr style={hr} />
            
            <Text style={paragraph}>
              <strong>About Resume256:</strong>
            </Text>
            
            <Text style={paragraph}>
              Resume256 is a privacy-first resume builder with end-to-end encryption. 
              Your resume data is encrypted on your device before being stored, ensuring 
              complete privacy and security.
            </Text>
            
            <Text style={footer}>
              We&apos;re excited to have you as an alpha tester! Your feedback will help us 
              improve the platform.
            </Text>
            
            <Text style={footer}>
              If you have any questions or feedback, feel free to reach out.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default AlphaAccessApprovedEmail;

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

const listItem = {
  fontSize: '16px',
  lineHeight: '26px',
  color: '#525252',
  margin: '8px 0',
  paddingLeft: '16px',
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

