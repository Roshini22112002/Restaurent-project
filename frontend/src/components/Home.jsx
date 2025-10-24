import React from 'react';
import {Typography,Button,IconButton,Box,Container,Grid,Card} from '@mui/material';
import DeliveryDiningIcon from '@mui/icons-material/DeliveryDining';
import CelebrationIcon from '@mui/icons-material/Celebration';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      <Box
        sx={{
          minHeight: '60vh',
          backgroundImage: "url('/images/bg.jpg')",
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
          <Typography variant="h1" sx={{ fontSize: { xs: '2.5rem', md: '4rem' }, fontWeight: 'black', mb: 2, fontFamily: 'Epilogue, sans-serif' }}>Experience Authentic Flavors</Typography>
          <Typography variant="body1" sx={{ fontSize: { xs: '1rem', md: '1.125rem' }, maxWidth: '32rem', mx: 'auto', mb: 4 }}>Savor the taste of our culinary creations, made with the freshest ingredients and a passion for perfection.</Typography>
          <Link to='/service'><Button variant="contained" sx={{ backgroundColor: '#ec6d13', '&:hover': { backgroundColor: '#d55a0f' }, px: 3, py: 1.5, fontSize: { xs: '1rem', md: '1.125rem' } }}>View Services</Button></Link>
        </Box>
      </Box>
      <Container sx={{ py: { xs: 5, md: 8 }, px: { xs: 2, sm: 5 } }} maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Box
             component="img"
             src="/images/about.jpg"
              sx={{ width: '100%', height:  { xs: 100, md: 300 }, borderRadius: 2, aspectRatio: '4/3', objectFit: 'cover' }}
            />
          </Grid>
          <Grid item xs={12} md={6} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            <Typography variant="h2" sx={{ fontSize: '2rem', fontWeight: 'bold', mb: 2 }}>About Us</Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>Discover our story and the passion behind our dishes. We believe in creating memorable dining experiences through exceptional food and a warm, inviting atmosphere.</Typography>
          </Grid>
        </Grid>
      </Container>
      <Box sx={{ backgroundColor: '#f8f7f6', py: { xs: 5, md: 8 } }}>
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 5 } }}>
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography variant="h2" sx={{ fontSize: '2rem', fontWeight: 'bold', mb: 2 }}>Our Services</Typography>
            <Typography variant="body1" sx={{ maxWidth: '32rem', mx: 'auto' }}>From a quick bite to a grand celebration, we've got you covered.</Typography>
          </Box>
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Card sx={{ textAlign: 'center', p: 4, border: '1px solid #e5e5e5', backgroundColor: 'white' }}>
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                  <Box sx={{ width: 64, height: 64, borderRadius: '50%', backgroundColor: '#ec6d1310', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <DeliveryDiningIcon sx={{ fontSize: '2rem', color: '#ec6d13' }} />
                  </Box>
                </Box>
                <Typography variant="h3" sx={{ fontSize: '1.25rem', fontWeight: 'bold', mb: 1 }}>Fast & Easy Online Ordering</Typography>
                <Typography variant="body2">Get your favorite dishes delivered to your doorstep in minutes.</Typography>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ textAlign: 'center', p: 4, border: '1px solid #e5e5e5', backgroundColor: 'white' }}>
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                  <Box sx={{ width: 64, height: 64, borderRadius: '50%', backgroundColor: '#ec6d1310', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <CelebrationIcon sx={{ fontSize: '2rem', color: '#ec6d13' }} />
                  </Box>
                </Box>
                <Typography variant="h3" sx={{ fontSize: '1.25rem', fontWeight: 'bold', mb: 1 }}>Private Events & Catering</Typography>
                <Typography variant="body2">Host your special occasions with us for an unforgettable experience.</Typography>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ textAlign: 'center', p: 4, border: '1px solid #e5e5e5', backgroundColor: 'white' }}>
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                  <Box sx={{ width: 64, height: 64, borderRadius: '50%', backgroundColor: '#ec6d1310', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <RestaurantIcon sx={{ fontSize: '2rem', color: '#ec6d13' }} />
                  </Box>
                </Box>
                <Typography variant="h3" sx={{ fontSize: '1.25rem', fontWeight: 'bold', mb: 1 }}>Dine-In Experience</Typography>
                <Typography variant="body2">Enjoy our cozy and elegant ambiance for a perfect meal out.</Typography>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container sx={{ py: { xs: 5, md: 8 }, px: { xs: 2, sm: 5 } }} maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h2" sx={{ fontSize: '2rem', fontWeight: 'bold', mb: 2 }}>Featured Categories</Typography>
          <Typography variant="body1" sx={{ maxWidth: '32rem', mx: 'auto' }}>Explore our culinary highlights, crafted with love and the finest ingredients.</Typography>
        </Box>
        <Grid container spacing={7}>
          <Grid item xs={12} md={4}>
            <Box sx={{ position: 'relative', overflow: 'hidden', borderRadius: 2, '&:hover img': { transform: 'scale(1.05)' }, transition: 'transform 0.3s' }}>
              <Box
                component="img"
                src="/images/pizza.jpg"
                
                sx={{  width: { xs: 200, sm: 250, md: 300 }, 
                height: { xs: 200, sm: 250, md: 300 }, objectFit: 'cover', transition: 'transform 0.3s' }}
              />
              <Box sx={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'flex-end', p: 3 }}>
                <Typography variant="h3" sx={{ color: 'white', fontSize: '1.5rem', fontWeight: 'bold' }}>Handcrafted Pizzas</Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ position: 'relative', overflow: 'hidden', borderRadius: 2, '&:hover img': { transform: 'scale(1.05)' }, transition: 'transform 0.3s' }}>
              <Box
                component="img"
                src="/images/cocktail.jpg"
                sx={{  width: { xs: 200, sm: 250, md: 300 }, 
                height: { xs: 200, sm: 250, md: 300 }, objectFit: 'cover', transition: 'transform 0.3s' }}
              />
              <Box sx={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'flex-end', p: 3 }}>
                <Typography variant="h3" sx={{ color: 'white', fontSize: '1.5rem', fontWeight: 'bold' }}>Signature Cocktails</Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ position: 'relative', overflow: 'hidden', borderRadius: 2, '&:hover img': { transform: 'scale(1.05)' }, transition: 'transform 0.3s' }}>
              <Box
                component="img"
                src="/images/Cake.jpg"
                
                sx={{  width: { xs: 200, sm: 250, md: 300 }, 
                height: { xs: 200, sm: 250, md: 300 }, objectFit: 'cover', transition: 'transform 0.3s' }}
              />
              <Box sx={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'flex-end', p: 3 }}>
                <Typography variant="h3" sx={{ color: 'white', fontSize: '1.5rem', fontWeight: 'bold' }}>Delicious Cakes</Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
      <Box sx={{ backgroundColor: '#ec6d1310', py: { xs: 8, md: 12 } }}>
        <Container sx={{ textAlign: 'center', px: { xs: 2, sm: 5 } }} maxWidth="lg">
          <Typography variant="h2" sx={{ fontSize: '2rem', fontWeight: 'bold', mb: 2 }}>Ready for a Taste of Perfection?</Typography>
          <Typography variant="body1" sx={{ fontSize: '1.125rem', maxWidth: '32rem', mx: 'auto', mb: 4 }}>Don't wait to experience the best flavors in town. Order online now or book your table for an unforgettable dining experience.</Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
            <Link to='/category'><Button variant="contained" sx={{ backgroundColor: '#ec6d13', '&:hover': { backgroundColor: '#d55a0f' }, px: 3, py: 1.5, fontSize: { xs: '1rem', md: '1.125rem' } }}>View Full Menu</Button></Link>
          </Box>
        </Container>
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
    </div>
  );
};

export default Home;
