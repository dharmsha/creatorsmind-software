'use client';

import React, { useState, useMemo } from 'react';
import {
  Container, Grid, Paper, Typography, TextField, Button, Box, Alert,
  Stack, IconButton, Fade, InputAdornment, Tooltip
} from '@mui/material';
import {
  Send, Phone, Email, LocationOn, Instagram, Twitter, Facebook, LinkedIn,
  CheckCircle, Person, Subject
} from '@mui/icons-material';
import { createTheme, ThemeProvider, styled } from '@mui/material/styles';

// --- Theme Configuration ---
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#ffffff' },
    background: { default: '#050505', paper: '#0f0f0f' },
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
    h2: { fontWeight: 800, letterSpacing: '-0.02em' },
  },
  shape: { borderRadius: 12 },
});

// --- Styled Components ---
const GlassPaper = styled(Paper)(({ theme }) => ({
  background: 'rgba(15, 15, 15, 0.6)',
  backdropFilter: 'blur(12px)',
  borderRadius: '24px',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  padding: theme.spacing(5),
  boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(3),
  },
}));

const StyledTextField = styled(TextField)({
  '& .MuiOutlinedInput-root': {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.1)' },
    '&:hover fieldset': { borderColor: 'rgba(255, 255, 255, 0.2)' },
    '&.Mui-focused fieldset': { borderColor: 'rgba(255, 255, 255, 0.5)' },
  },
});

const ContactInfoBox = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: '20px',
  background: 'rgba(255,255,255,0.02)',
  border: '1px solid rgba(255,255,255,0.05)',
  display: 'flex',
  alignItems: 'center',
  gap: '20px',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'rgba(255,255,255,0.05)',
    transform: 'translateX(8px)',
    borderColor: 'rgba(255,255,255,0.1)',
  }
}));

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Memoized Static Data to prevent re-renders and Fix "Key" issues
  const socialLinks = useMemo(() => [
    { id: 'social-1', name: 'Instagram', icon: <Instagram />, color: '#E4405F' },
    { id: 'social-2', name: 'Twitter', icon: <Twitter />, color: '#1DA1F2' },
    { id: 'social-3', name: 'LinkedIn', icon: <LinkedIn />, color: '#0A66C2' },
    { id: 'social-4', name: 'Facebook', icon: <Facebook />, color: '#1877F2' },
  ], []);

  const contactDetails = useMemo(() => [
    { id: 'c1', label: 'Email us', value: 'hello@darkui.design', icon: <Email /> },
    { id: 'c2', label: 'Call us', value: '+91 98765 43210', icon: <Phone /> },
    { id: 'c3', label: 'Visit us', value: 'Mumbai, MH, India', icon: <LocationOn /> },
  ], []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulation: Yahan aap apni API call (Axios/Fetch) daal sakte hain
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSuccess(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ 
        bgcolor: 'background.default', 
        minHeight: '100vh', 
        color: 'text.primary',
        py: { xs: 6, md: 10 },
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle Background Glow */}
        <Box sx={{
          position: 'absolute', top: '-10%', right: '-10%',
          width: '400px', height: '400px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, rgba(0,0,0,0) 70%)',
          zIndex: 0
        }} />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Grid container spacing={8}>
            
            {/* Left Section: Info */}
            <Grid item xs={12} md={5}>
              <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
                <Typography variant="overline" sx={{ color: 'grey.500', fontWeight: 600, letterSpacing: 3 }}>
                  CONTACT
                </Typography>
                <Typography variant="h2" sx={{ mt: 1, mb: 3 }}>
                  Let’s create <br /> 
                  <span style={{ color: '#777' }}>something new.</span>
                </Typography>
                <Typography variant="body1" sx={{ color: 'grey.400', mb: 5, maxWidth: '400px', lineHeight: 1.8 }}>
                  Our team is ready to help you bring your ideas to life. Fill out the form and we will be in touch.
                </Typography>

                <Stack spacing={2.5}>
                  {contactDetails.map((item) => (
                    <ContactInfoBox key={item.id}>
                      <Box sx={{ color: 'grey.500' }}>{item.icon}</Box>
                      <Box>
                        <Typography variant="caption" sx={{ color: 'grey.600', display: 'block', textTransform: 'uppercase' }}>
                          {item.label}
                        </Typography>
                        <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                          {item.value}
                        </Typography>
                      </Box>
                    </ContactInfoBox>
                  ))}
                </Stack>

                <Box sx={{ mt: 6 }}>
                  <Typography variant="subtitle2" sx={{ mb: 2, color: 'grey.500', textAlign: { xs: 'center', md: 'left' } }}>
                    STAY CONNECTED
                  </Typography>
                  <Stack direction="row" spacing={1.5} justifyContent={{ xs: 'center', md: 'flex-start' }}>
                    {socialLinks.map((social) => (
                      <Tooltip title={social.name} key={social.id}>
                        <IconButton 
                          sx={{ 
                            border: '1px solid rgba(255,255,255,0.08)',
                            transition: '0.3s',
                            '&:hover': { color: social.color, borderColor: social.color, transform: 'translateY(-3px)' }
                          }}
                        >
                          {social.icon}
                        </IconButton>
                      </Tooltip>
                    ))}
                  </Stack>
                </Box>
              </Box>
            </Grid>

            {/* Right Section: Form */}
            <Grid item xs={12} md={7}>
              <GlassPaper elevation={0}>
                {success && (
                  <Fade in={success}>
                    <Alert 
                      severity="success" 
                      icon={<CheckCircle fontSize="inherit" />}
                      sx={{ mb: 4, borderRadius: '12px', bgcolor: 'rgba(46, 125, 50, 0.15)', color: '#81c784' }}
                    >
                      Message received! We will get back to you soon.
                    </Alert>
                  </Fade>
                )}

                <Box component="form" onSubmit={handleSubmit}>
                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <StyledTextField
                        fullWidth label="Name" name="name" required
                        value={formData.name} onChange={handleChange}
                        InputProps={{ 
                          startAdornment: <InputAdornment position="start"><Person fontSize="small" sx={{ opacity: 0.6 }} /></InputAdornment> 
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <StyledTextField
                        fullWidth label="Email" name="email" type="email" required
                        value={formData.email} onChange={handleChange}
                        InputProps={{ 
                          startAdornment: <InputAdornment position="start"><Email fontSize="small" sx={{ opacity: 0.6 }} /></InputAdornment> 
                        }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <StyledTextField
                        fullWidth label="Subject" name="subject" required
                        value={formData.subject} onChange={handleChange}
                        InputProps={{ 
                          startAdornment: <InputAdornment position="start"><Subject fontSize="small" sx={{ opacity: 0.6 }} /></InputAdornment> 
                        }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <StyledTextField
                        fullWidth label="How can we help?" name="message" 
                        multiline rows={5} required
                        value={formData.message} onChange={handleChange}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Button
                        type="submit" fullWidth variant="contained" size="large"
                        disabled={loading}
                        endIcon={!loading && <Send />}
                        sx={{
                          py: 2, bgcolor: 'white', color: 'black', fontWeight: 800,
                          borderRadius: '14px', textTransform: 'none', fontSize: '1rem',
                          '&:hover': { bgcolor: '#ddd' },
                          '&.Mui-disabled': { bgcolor: 'rgba(255,255,255,0.1)', color: 'grey.500' }
                        }}
                      >
                        {loading ? 'Sending...' : 'Send Message'}
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              </GlassPaper>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </ThemeProvider>
  );
}