import React from 'react';
import {
  Typography,
  Button,
  Box,
  Container,
  Grid,
  CardMedia,
  Avatar,
  IconButton
} from '@mui/material';
import { Link } from 'react-router-dom';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';

const Aboutus = () => {
  const teamMembers = [
    {
      name: 'Julianne Moore',
      role: 'Head Chef & Co-Founder',
      description: 'With over 20 years of experience in Michelin-starred kitchens, Chef Julianne brings a creative and modern approach to classic dishes.',
      image: '/images/chief1.jpg',
    },
    {
      name: 'David Chen',
      role: 'Sous Chef',
      description: 'David\'s expertise in pastry and Garde Manger adds a layer of artistry and precision to our culinary creations.',
      image: '/images/chief3.jpg',
    },
    {
      name: 'Emily Sato',
      role: 'General Manager',
      description: 'Emily ensures every guest feels welcomed and every service runs smoothly, leading our front-of-house with grace and expertise.',
      image: '/images/chief2.jpg',
    },
  ];

  const galleryImages = [
    '/images/a1.jpg',
    '/images/a7.jpg',
    '/images/a6.jpg',
    '/images/a5.jpg',
    '/images/a4.jpg',
    '/images/a3.jpg',
    '/images/a2.jpg',
    '/images/a8.jpg',
  ];

  return (
    <>
      <Box
        sx={{
          height: '384px',
          backgroundImage: 'url("/images/aboutbg.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'flex-end',
          overflow: 'hidden',
          borderRadius: 3,
          mx: 4,
          my: 3,
          marginTop:"80px"
        }}
      >
        <Box sx={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)', p: 3, width: '100%' }}>
          <Typography variant="h1" sx={{ fontSize: '3rem', fontWeight: 'bold', color: 'white', fontFamily: 'Playfair Display, serif' }}>Our Culinary Journey</Typography>
        </Box>
      </Box>

      {/* Story */}
      <Container sx={{ py: 8, px: 4 }} maxWidth="lg">
        <Typography variant="h2" sx={{ fontSize: '2rem', fontWeight: 'bold', mb: 2, fontFamily: 'Playfair Display, serif', color: '#4A0404' }}>Our Story</Typography>
        <Typography variant="body1" sx={{ fontSize: '1rem', lineHeight: 1.7, color: '#181411' }}>
          Founded in 2010 by a group of passionate food lovers, The Gilded Spoon began as a humble dream to bring authentic, high-quality cuisine to our community. We started with a small, intimate space, focusing on time-honored recipes passed down through generations. Our journey has been one of growth, innovation, and an unwavering commitment to excellence. From our first-ever service to earning prestigious culinary awards, every milestone has been a testament to our dedication to creating unforgettable dining experiences.
        </Typography>
      </Container>

     
      <Box sx={{ py: 8, backgroundColor: '#F5EFEA', borderRadius: 3, mx: 4 }}>
        <Container maxWidth="lg">
          <Typography variant="h2" sx={{ fontSize: '2rem', fontWeight: 'bold', mb: 6, textAlign: 'center', fontFamily: 'Playfair Display, serif', color: '#4A0404' }}>Our Staff Profile</Typography>
          <Grid container spacing={6}>
            {teamMembers.map((member, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Box sx={{ textAlign: 'center' }}>
                  <Avatar
                    src={member.image}
                    sx={{ width: 192, height: 192, mx: 'auto', mb: 2, border: '4px solid #D4AF37' }}
                  />
                  <Typography variant="h5" sx={{ fontWeight: 'bold', fontFamily: 'Playfair Display, serif', color: '#4A0404' }}>{member.name}</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'medium', color: '#18141180', mb: 1 }}>{member.role}</Typography>
                  <Typography variant="body2" sx={{ color: '#181411' }}>{member.description}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Container sx={{ py: 8, px: 4 }} maxWidth="lg">
        <Grid container spacing={6} sx={{ textAlign: 'center' }}>
          <Grid item xs={12} md={4}>
            <Typography variant="h3" sx={{ fontSize: '1.5rem', fontWeight: 'bold', mb: 1, fontFamily: 'Playfair Display, serif', color: '#4A0404' }}>Our Mission</Typography>
            <Typography variant="body1" sx={{ color: '#181411' }}>To delight every guest with an exceptional dining experience, rooted in culinary excellence and heartfelt hospitality.</Typography>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="h3" sx={{ fontSize: '1.5rem', fontWeight: 'bold', mb: 1, fontFamily: 'Playfair Display, serif', color: '#4A0404' }}>Our Vision</Typography>
            <Typography variant="body1" sx={{ color: '#181411' }}>To be a celebrated culinary destination known for our innovative cuisine and our role in the vibrant local community.</Typography>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="h3" sx={{ fontSize: '1.5rem', fontWeight: 'bold', mb: 1, fontFamily: 'Playfair Display, serif', color: '#4A0404' }}>Our Values</Typography>
            <Typography variant="body1" sx={{ color: '#181411' }}>Quality, Creativity, Community, and Integrity guide every decision we make, from the kitchen to the dining room.</Typography>
          </Grid>
        </Grid>
      </Container>
      <Container sx={{ py: 8, px: 4 }} maxWidth="lg">
        <Typography variant="h2" sx={{ fontSize: '2rem', fontWeight: 'bold', mb: 6, textAlign: 'center', fontFamily: 'Playfair Display, serif', color: '#4A0404' }}>A Glimpse Inside</Typography>
        <Grid container spacing={1}>
          {galleryImages.map((image, index) => (
            <Grid item xs={6} md={3} key={index}>
              <CardMedia
                component="img"
                image={image}
                sx={{ width: '100%', height: 'auto', borderRadius: 1 }}
              />
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{ py: 8, textAlign: 'center', px: 4 }}>
        <Typography variant="body1" sx={{ fontSize: '1.5rem', fontStyle: 'italic', maxWidth: '32rem', mx: 'auto', mb: 2, color: '#181411' }}>
          "Dining at The Gilded Spoon is more than a meal; it's an experience that tantalizes the senses and warms the soul."
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 'bold', color: '#4A0404' }}>- Esteemed Food Critic Monthly</Typography>
        <Link to='/category'><Button variant="contained" sx={{ backgroundColor: '#D4AF37', color: '#4A0404', '&:hover': { backgroundColor: '#C4A027' }, mt: 6, px: 3, py: 1.5 }}>Explore Our Menu</Button></Link>
      </Box>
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

export default Aboutus;
