import sendgrid from '@sendgrid/mail';
import type { NextApiRequest, NextApiResponse } from 'next';

const text = (value: unknown, maxLength: number) =>
  typeof value === 'string' ? value.trim().slice(0, maxLength) : '';

export default async function sendEmail(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const values = {
    name: text(req.body?.name, 200),
    email: text(req.body?.email, 200),
    phone: text(req.body?.phone, 200),
    company: text(req.body?.company, 200),
    message: text(req.body?.message, 5000),
  };
  if (!values.name || !values.message || !/^[^\s@]+@[^\s@]+$/.test(values.email)) {
    return res.status(400).json({ error: 'Invalid form data' });
  }

  const apiKey = process.env.SENDGRID_API_KEY;
  if (!apiKey) {
    console.error('SENDGRID_API_KEY is not set');
    return res.status(500).json({ error: 'Mail delivery failed' });
  }

  try {
    sendgrid.setApiKey(apiKey);
    await sendgrid.send({
      to: values.email,
      from: 'info@mutably.io',
      bcc: ['info@mutably.io', 'galla@mutably.io'],
      templateId: 'd-5b4d7dc284ea4a06aff9a6ff11d364ef',
      dynamicTemplateData: values,
    });
  } catch (error) {
    console.error('SendGrid rejected the contact email', error instanceof Error ? error.message : error);
    return res.status(500).json({ error: 'Mail delivery failed' });
  }

  return res.status(200).json({ error: '' });
}
