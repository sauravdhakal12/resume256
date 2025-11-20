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

interface FeedbackNotificationEmailProps {
  userEmail: string;
  scope: 'template' | 'general';
  templateName?: string;
  category: string;
  subject: string;
  message: string;
  url?: string;
  userAgent?: string;
  timestamp: string;
}

export const FeedbackNotificationEmail = ({
  userEmail,
  scope,
  templateName,
  category,
  subject,
  message,
  url,
  userAgent,
  timestamp,
}: FeedbackNotificationEmailProps) => {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          <Section style={box}>
            <Text style={heading}>
              New Feedback: {category}
            </Text>

            <Text style={paragraph}>
              A user has submitted feedback for Resume256.
            </Text>
            
            <Hr style={hr} />

            <Text style={label}>From:</Text>
            <Text style={value}>
              <Link href={`mailto:${userEmail}`}>{userEmail}</Link>
            </Text>

            <Text style={label}>Scope:</Text>
            <Text style={value}>
              {scope === 'template' ? `Template-specific: ${templateName}` : 'General'}
            </Text>

            <Text style={label}>Category:</Text>
            <Text style={value}>{category}</Text>

            <Text style={label}>Subject:</Text>
            <Text style={value}>{subject}</Text>

            <Text style={label}>Message:</Text>
            <Text style={messageBox}>{message}</Text>

            <Hr style={hr} />

            <Text style={label}>Context:</Text>
            {url && (
              <Text style={contextItem}>
                <strong>URL:</strong> {url}
              </Text>
            )}
            {userAgent && (
              <Text style={contextItem}>
                <strong>Browser:</strong> {userAgent}
              </Text>
            )}
            <Text style={contextItem}>
              <strong>Timestamp:</strong> {timestamp}
            </Text>

            <Hr style={hr} />

            <Text style={footer}>
              This is an automated notification from Resume256.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default FeedbackNotificationEmail;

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

const messageBox = {
  fontSize: '16px',
  lineHeight: '24px',
  color: '#1a1a1a',
  margin: '0 0 16px 0',
  padding: '16px',
  backgroundColor: '#f6f9fc',
  borderRadius: '4px',
  whiteSpace: 'pre-wrap' as const,
  border: '1px solid #e6ebf1',
};

const contextItem = {
  fontSize: '14px',
  lineHeight: '20px',
  color: '#525252',
  margin: '4px 0',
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

