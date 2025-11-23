import {
  Box,
  Button,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import AddShoppingCartOutlinedIcon from '@mui/icons-material/AddShoppingCartOutlined';
import { useState } from 'react';

const ProductDetails = ({ item }) => {
  const [selcetedImge, setselcetedImge] = useState(0);

  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      alignItems={{ xs: 'center' }}
      gap={3}
    >
      <Box display={'flex'}>
        <img
          src={`${import.meta.env.VITE_BASE_URL}${
            item.productImage[selcetedImge].url
          }`}
          alt=""
          width={340}
        />
      </Box>

      <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
        <Typography variant="h5">{item.productCategory}`s Fashon</Typography>

        <Typography my={0.4} fontSize={'22px'} color={'crimson'} variant="h6">
          ${item.productPrice}
        </Typography>

        <Typography variant="body1">{item.productDescription}</Typography>

        <Stack
          direction={'row'}
          gap={1}
          my={3}
          justifyContent={{ xs: 'center', md: 'normal' }}
        >
          <ToggleButtonGroup
            value={selcetedImge}
            exclusive
            sx={{
              '.Mui-selected': {
                opacity: 1,
              },
            }}
          >
            {item.productImage.map((img, i) => {
              return (
                <ToggleButton
                  key={i}
                  value={i}
                  sx={{
                    width: '110px',
                    height: '110px ',
                    mx: 1,
                    p: '0',
                    opacity: '0.5',
                  }}
                >
                  <img
                    style={{ borderRadius: 3 }}
                    src={`${import.meta.env.VITE_BASE_URL}${img.url}`}
                    width={'100%'}
                    height={'100%'}
                    onClick={() => {
                      setselcetedImge(i);
                    }}
                  />
                </ToggleButton>
              );
            })}
          </ToggleButtonGroup>
        </Stack>

        <Button
          variant="contained"
          sx={{ textTransform: 'capitalize', mb: { xs: 2.4, md: 0 } }}
        >
          <AddShoppingCartOutlinedIcon fontSize="small" sx={{ mr: 1 }} />
          Buy Now
        </Button>
      </Box>
    </Stack>
  );
};

export default ProductDetails;
