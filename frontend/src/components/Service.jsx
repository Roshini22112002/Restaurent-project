import React from 'react';
import {Typography,Button,IconButton,Box,Container,Grid,Card,CardContent,CardMedia,} from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';

const Service = () => {

  const services = [
    {
      title: 'Dine-In Experience',
      description: 'Enjoy our exquisite menu in a cozy and elegant ambiance, perfect for any occasion.',
      image: '/images/dining.jpg',
      buttonText: 'Book a Table',
    },
    {
      title: 'Takeaway',
      description: 'Get your favorite dishes to go. Quick, convenient, and perfect tasty meal at home.',
      image: '/images/take.jpg',
      buttonText: 'View Menu & Order',
    },
    {
      title: 'Online Delivery',
      description: 'Delicious food from our kitchen deliver your doorstep through our trusted partners.',
      image: '/images/delivery.jpg',
      buttonText: 'Order Delivery',
    },
    {
      title: 'Catering',
      description: 'We offer customized and favorites  menus to make your gathering unforgettable.......',
      image: '/images/catering.jpg',
      buttonText: 'Book our service',
    },
    {
      title: 'Event Booking',
      description: 'Host your private parties, corporate functions, and special party at our elegant venue.',
      image: '/images/event.jpg',
      buttonText: 'Book Your Event',
    },
    {
      title: 'Private Dining',
      description: 'Experience intimate dining in our exclusive private rooms for special occasions.',
      image: '/images/private.jpg',
      buttonText: 'Book Private dining',
    },
  ];

  return (
    <>
      <Box
        sx={{
          minHeight: '60vh',
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.2) 100%), url("/images/back.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          color: 'white',
          p: 4,
          marginTop:"80px"
        }}
      >
        <Box>
          <Typography variant="h1" sx={{ fontSize: { xs: '2.5rem', md: '4rem' }, fontWeight: 'black', mb: 2, fontFamily: 'Epilogue, sans-serif' }}>Experience Rose Res</Typography>
          <Typography variant="body1" sx={{ fontSize: { xs: '1rem', md: '1.125rem' }, maxWidth: '32rem', mx: 'auto', mb: 4 }}>Explore our wide range of services, from an unforgettable fine dining experience to bespoke catering for your special events.</Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
            <Button variant="outlined" sx={{ borderColor: 'white', color: 'white', '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }, px: 3, py: 1.5, fontSize: { xs: '1rem', md: '1.125rem' } }}>Book Now</Button>
          </Box>
        </Box>
      </Box>

      <Container sx={{ py: { xs: 5, md: 8 }, px: { xs: 2, sm: 3 } }} maxWidth="lg">
        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid item xs={12} sm={6} md={6} key={index}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column',justifyContent: 'space-between',textAlign: 'center', '&:hover': { boxShadow: 6, transform: 'translateY(-4px)' }, transition: 'all 0.3s ease' }}>
                <CardMedia
                  component="img"
                  height="250"
                  image={service.image}
                  alt={service.title}
                  sx={{ objectFit: 'cover',borderBottom: '3px solid #ec6d13' }}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h5" component="h3" sx={{ fontWeight: 'bold', mb: 2 }}>
                    {service.title}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 3 }}>
                    {service.description}
                  </Typography>
                  <Button
                    variant="contained"
                    sx={{
                      backgroundColor: 'rgba(236, 109, 19, 0.2)',
                      color: '#ec6d13',
                      '&:hover': { backgroundColor: '#ec6d13', color: 'white' },
                      mt: 'auto'
                    }}
                  >
                    {service.buttonText}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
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

export default Service;
