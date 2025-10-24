import React from 'react'
import { AppBar,Toolbar,Box,Typography,Button,IconButton,Drawer,List,ListItem,ListItemText } from '@mui/material'
import { useState } from 'react';
import { Link } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
const Navbar = () => {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const toggleDrawer = () => setDrawerOpen(!drawerOpen);

  return (
    <div>
      <AppBar position="fixed" sx={{ backgroundColor: 'rgba(248, 247, 246, 0.8)', backdropFilter: 'blur(4px)', color: '#181411', boxShadow: 'none' }}>
        <Toolbar sx={{ maxWidth: '1280px', mx: 'auto', width: '100%', px: { xs: 2, sm: 5 } ,justifyContent: 'space-between'}}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <IconButton
              color="inherit"
              edge="start"
              onClick={toggleDrawer}
              sx={{ display: { xs: 'block', md: 'none' }, color: 'black' }}
            >
              <MenuIcon />
            </IconButton>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
                component="img"
                src="/images/log.png" 
                alt="Rose Res Logo"
                sx={{ height: 40, width: 'auto' }}
              />
            <Typography variant="h6" component="h2" sx={{ fontWeight: 'bold' }}>Rose Res</Typography>
          </Box>
          </Box>
          <Box sx={{ display: { xs: 'none', md: 'flex' }, justifyContent: 'flex-end', gap: 3 }}>
            <Link to='/'><Button color="inherit" sx={{ '&:hover': { color: '#ec6d13'} ,color:'#ec6d13'}}>Home</Button></Link>
            <Link to='service'> <Button color="inherit" sx={{ '&:hover': { color: '#ec6d13' },color:'#ec6d13' }}>Service</Button></Link>
            <Link to='/category'><Button color="inherit" sx={{ '&:hover': { color: '#ec6d13' },color:'#ec6d13' }}>Category</Button></Link>
            <Link to='/about'><Button color="inherit" sx={{ '&:hover': { color: '#ec6d13' },color:'#ec6d13' }}>About Us</Button></Link>
            <Link to='/contact'><Button color="inherit" sx={{ '&:hover': { color: '#ec6d13' },color:'#ec6d13' }}>Contact</Button></Link>
          </Box>
        </Toolbar>
      </AppBar>
      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer} PaperProps={{
    sx: {
      backgroundColor: 'rgba(248, 247, 246, 0.3)', 
      backdropFilter: 'blur(4px)',
    },
  }}>
        <List sx={{ width: 250 }}>
          {[
            { text: 'Home', link: '/' },
            { text: 'Service', link: '/service' },
            { text: 'Category', link: '/category' },
            { text: 'About Us', link: '/about' },
            { text: 'Contact', link: '/contact' },
          ].map((item) => (
            <ListItem
              button
              key={item.text}
              component={Link}
              to={item.link}
              onClick={toggleDrawer}
            >
              <ListItemText primary={item.text}
              sx={{color:"black",'&:hover': { color: '#ec6d13' },
              '&:active': { color: '#ec6d13' }}} />
            </ListItem>
          ))}
        </List>
      </Drawer>   
          
    </div>
  )
}

export default Navbar
