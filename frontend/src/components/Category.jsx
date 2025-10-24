import React from 'react';
import {Typography,Button,Box,Container,Grid,Card,CardMedia,IconButton} from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';

const Category = () => {
  const categories = [
    {
      title: 'Pizzaaa',
      image: '/images/pizzas.jpg',
    },
    {
      title: 'Burgers',
      image: '/images/burger.jpg',
    },
    {
      title: 'Desserts',
      image: '/images/dessert.jpg',
    },
    {
      title: 'Drinkss',
      image: '/images/drinks.jpg',
    },
    {
      title: 'Saladss',
      image: '/images/salad.jpg',
    },
    {
      title: 'Appetizers',
      image: '/images/apitizer.jpg',
    },
  ];

  return (
    <>
      <Box
        sx={{
          minHeight: '480px',
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.2) 100%), url("/images/background.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          color: 'white',
          p: 4,
          m: 2,
          borderRadius: 2,
          marginTop:"80px"
        }}
      >
        <Box>
          <Typography variant="h1" sx={{ fontSize: '3rem', fontWeight: 'black', mb: 2, fontFamily: 'Epilogue, sans-serif', letterSpacing: '-0.033em' }}>Deliciously Crafted, Just for You.</Typography>
          <Typography variant="body1" sx={{ fontSize: '1rem', mb: 4 }}>Explore our menu and find your new favorite dish.</Typography>
          <Button variant="outlined" sx={{ color:'white', '&:hover': { backgroundColor: '#800000' }, px: 3, py: 1.5, fontSize: '1rem', fontWeight: 'bold' }}>View Full Menu</Button>
        </Box>
      </Box>


      <Container sx={{ py: 10, px: 2 }} maxWidth="lg">
        <Typography variant="h2" sx={{ textAlign: 'center', fontSize: '2rem', fontWeight: 'bold', mb: 5, color: '#333333', fontFamily: 'Epilogue, sans-serif' }}>What Are You Craving?</Typography>
        <Grid container spacing={7}>
          {categories.map((category, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card sx={{ position: 'relative', overflow: 'hidden', borderRadius: 2, boxShadow: 3, '&:hover .MuiCardMedia-root': { transform: 'scale(1.05)' }, transition: 'transform 0.3s ease' }}>
                <CardMedia
                  component="div"
                  sx={{
                    height: { xs: 220, sm: 280, md: 100 },
                    backgroundImage: `linear-gradient(0deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 100%), url(${category.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    display: 'flex',
                    alignItems: 'flex-end',
                    p: 2,
                    transition: 'transform 0.3s ease',
                  }}
                >
                  <Typography variant="h4" sx={{ color: 'white', fontWeight: 'bold', fontSize: '1.5rem' }}>
                    {category.title}
                  </Typography>
                </CardMedia>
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

export default Category;
