import { Box, Button, Typography } from '@mui/material';

const Footer = () => {
  return (
    <Box
      sx={{
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        bgcolor: '#2B3445',
        py: 1.3,
      }}
    >
      <Typography
        display={'flex'}
        justifyContent={'center'}
        alignItems={'center'}
        color={'HighlightText'}
        variant="h6"
        sx={{ fontSize: 18 }}
      >
        Designed and developed by
        <Button
          sx={{
            borderRadius: 2,
            color: '#ff7790',
            fontSize: '18px',
            textTransform: 'capitalize',
            mx: 0.5,
          }}
          variant="text"
        >
          Ahmed Essam
        </Button>
        ©2025
      </Typography>
    </Box>
  );
};

export default Footer;
