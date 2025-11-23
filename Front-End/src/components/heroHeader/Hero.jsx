import { Box, Button, Container, Link, Stack, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

//@ Swiper import
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import './swiper.css';

const mySlider = [
  { text: 'MEN', link: '/public/images/banner-15.jpg' },
  { text: 'WOMEN', link: '/public/images/banner-25.jpg' },
];

const Hero = () => {
  return (
    <Container
      maxWidth="xl"
      sx={{ mt: 2.5, display: 'flex', alignItems: 'center', gap: 2 }}
    >
      <Swiper
        loop={true}
        pagination={{ dynamicBullets: true }}
        modules={[Pagination]}
        className="mySwiper"
      >
        {mySlider.map((item, i) => {
          return (
            <SwiperSlide key={i}>
              <img src={item.link} alt="" sx={{ width: '100%' }} />
              <Box
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: '10%',
                  transform: 'Translatey(-50%)',
                  textAlign: 'left',
                }}
              >
                <Typography variant={'h5'} sx={{ color: '#222' }}>
                  LIFESTYLE COLLECTION
                </Typography>

                <Typography
                  variant="h3"
                  sx={{ color: '#222', fontWeight: 400, my: 1 }}
                >
                  {item.text}
                </Typography>

                <Stack direction={'row'} alignItems={'center'}>
                  <Typography sx={{ color: '#333', mr: 1 }} variant="h4">
                    SALE UP TO
                  </Typography>
                  <Typography sx={{ color: '#d23f57' }} variant="h4">
                    30% OFF
                  </Typography>
                </Stack>

                <Typography
                  sx={{ color: '#000', fontWeight: 300, my: 1 }}
                  variant="body1"
                >
                  Get Free Shopping On Orders Over $99.00
                </Typography>

                <Button
                  sx={{
                    px: 5,
                    py: 1,
                    mt: 2,
                    backgroundColor: '#222',
                    boxShadow: '0px 4px 16px rgba(43,52,69,0.1)',
                    color: '#fff',
                    borderRadius: '2px',
                    '&:hover': {
                      bgcolor: '#151515',
                      boxShadow: '0px 4px 16px rgba(43,52,69,0.1)',
                    },
                  }}
                  variant="contained"
                >
                  SHOP NOW
                </Button>
              </Box>
            </SwiperSlide>
          );
        })}
      </Swiper>

      <Box
        sx={{
          display: { xs: 'none', md: 'block' },
          minWidth: '26.7% ',
        }}
      >
        <Box position={'relative'}>
          <img src="/public/images/banner-17.jpg" width={'100%'} />
          <Stack
            sx={{
              position: 'absolute',
              top: '50%',
              transform: 'Translatey(-50%)',
              left: '30px',
            }}
          >
            <Typography
              variant="caption"
              sx={{
                color: '#2b3445',
                fontSize: '18px',
              }}
            >
              New ARRIVALS
            </Typography>

            <Typography
              variant="h6"
              sx={{
                color: '#2b3445',
                lineHeight: '16px',
                fontWeight: 'bold',
              }}
            >
              SUMMER
            </Typography>

            <Typography
              variant="h6"
              sx={{
                color: '#2b3445',
                lineHeight: '16px',
                fontWeight: 'bold',
                my: 1,
              }}
            >
              SALE 20% OFF
            </Typography>

            <Link
              sx={{
                color: '#2b3445',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                transition: '0.2s',

                '&:hover': {
                  color: '#d23f57',
                },
              }}
              href="#"
              underline="none"
            >
              Shop Now
              <ArrowForwardIcon sx={{ fontSize: '13px' }} />
            </Link>
          </Stack>
        </Box>

        <Box position={'relative'}>
          <img src="/public/images/banner-16.jpg" width={'100%'} />
          <Stack
            sx={{
              position: 'absolute',
              top: '50%',
              transform: 'Translatey(-50%)',
              left: '30px',
            }}
          >
            <Typography
              variant="caption"
              sx={{
                color: '#2b3445',
                fontSize: '18px',
              }}
            >
              GAMING 4K
            </Typography>

            <Typography
              variant="h6"
              sx={{
                color: '#2b3445',
                lineHeight: '16px',
                fontWeight: 'bold',
              }}
            >
              DESKTOPS &
            </Typography>

            <Typography
              variant="h6"
              sx={{
                color: '#2b3445',
                lineHeight: '16px',
                fontWeight: 'bold',
                my: 1,
              }}
            >
              LAPTOPS
            </Typography>

            <Link
              sx={{
                color: '#2b3445',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                transition: '0.2s',

                '&:hover': {
                  color: '#d23f57',
                },
              }}
              href="#"
              underline="none"
            >
              Shop Now
              <ArrowForwardIcon sx={{ fontSize: '13px' }} />
            </Link>
          </Stack>
        </Box>
      </Box>
    </Container>
  );
};

export default Hero;
