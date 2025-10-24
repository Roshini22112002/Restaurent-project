import React from 'react';
import {
  Typography,
  Button,
  Box,
  Container,
  Grid,
  TextField,
  IconButton,
  Card,
  CardContent,
} from '@mui/material';

import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';

const Contact = () => {
  return (
    <>
      <Container sx={{ py: { xs: 6, lg: 10 }, px: { xs: 2, sm: 3, lg: 10 } }} maxWidth="lg">
        <Box sx={{ mb: 6 }}>
          <Typography variant="h1" sx={{ fontSize: { xs: '2.5rem', lg: '3rem' }, fontWeight: 'black', mb: 2, letterSpacing: '-0.033em' }}>Get in Touch</Typography>
          <Typography variant="body1" sx={{ fontSize: { xs: '1rem', lg: '1.125rem' }, color: '#897261' }}>We'd love to hear from you. Send us a message for inquiries or feedback.</Typography>
        </Box>

        <Grid container spacing={8}>
          <Grid item xs={12} lg={6}>
            <Box component="form"sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <TextField
                label="Name"
                name="name"
                placeholder="Enter your name"
                fullWidth
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'white',
                    '&:hover fieldset': { borderColor: '#ec6d13' },
                    '&.Mui-focused fieldset': { borderColor: '#ec6d13' },
                  },
                }}
              />
              <TextField
                label="Email"
                name="email"
                type="email"
                placeholder="Enter your email address"
                fullWidth
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'white',
                    '&:hover fieldset': { borderColor: '#ec6d13' },
                    '&.Mui-focused fieldset': { borderColor: '#ec6d13' },
                  },
                }}
              />
              <TextField
                label="Message"
                name="message"
                placeholder="Write your message here..."
                fullWidth
                multiline
                rows={6}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: 'white',
                    '&:hover fieldset': { borderColor: '#ec6d13' },
                    '&.Mui-focused fieldset': { borderColor: '#ec6d13' },
                  },
                }}
              />
              <Button
                type="submit"
                variant="contained"
                sx={{
                  backgroundColor: '#ec6d13',
                  '&:hover': { backgroundColor: '#d55a0f' },
                  height: 56,
                  fontSize: '1rem',
                  fontWeight: 'bold',
                }}
                fullWidth
              >
                Send Message
              </Button>
            </Box>
          </Grid>

        
          <Grid item xs={12} lg={6}>
            <Box sx={{ mb: 4 }}>
              <Box
                component="iframe"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.284218386121!2d-122.4219082846816!3d37.78310397975823!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4d3d%3A0x4a501367f076adff!2sSan%20Francisco%20City%20Hall!5e0!3m2!1sen!2sus!4v1678901234567"
                sx={{
                  width: '100%',
                  height: 320,
                  border: 0,
                  borderRadius: 3,
                  overflow: 'hidden',
                }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Box>

            <Card sx={{ backgroundColor: 'white', border: '1px solid #e6e0db', borderRadius: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 3 }}>
                  <LocationOnIcon sx={{ color: '#ec6d13', flexShrink: 0 }} />
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>Address</Typography>
                    <Typography variant="body2" sx={{ color: '#897261' }}>Kollemcode</Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 3 }}>
                  <PhoneIcon sx={{ color: '#ec6d13', flexShrink: 0 }} />
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>Phone</Typography>
                    <Typography variant="body2" sx={{ color: '#897261' }}>9087414708</Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                  <EmailIcon sx={{ color: '#ec6d13', flexShrink: 0 }} />
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>Email</Typography>
                    <Typography variant="body2" component="a" href="#" sx={{ color: '#ec6d13', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>roshiniroshini284@gmail.com</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      <Box sx={{ backgroundColor: '#181411', color: 'white', py: { xs: 5, md: 8 } }}>
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 6, mb: 4, flexWrap: 'wrap' }}>
            <Typography variant="body2" component="a" href="#" sx={{ color: '#9ca3af', textDecoration: 'none', '&:hover': { color: 'white' } }}>Contact Us<br></br>roshiniroshini284@gmail.com<br></br>9087414708<br></br>Kollemcode</Typography><br></br>
            
            
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 4 }}>
            <IconButton href="#" sx={{ color: '#9ca3af', '&:hover': { color: 'white' } }}><FacebookIcon /></IconButton>
            <IconButton href="#" sx={{ color: '#9ca3af', '&:hover': { color: 'white' } }}><InstagramIcon /></IconButton>
            <IconButton href="#" sx={{ color: '#9ca3af', '&:hover': { color: 'white' } }}><TwitterIcon /></IconButton>
          </Box>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="body2" sx={{ color: '#6b7280' }}>© 2025 Rose Res. All Rights Reserved.</Typography>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default Contact;
