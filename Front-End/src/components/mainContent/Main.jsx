import { Box, Container, IconButton, Stack, Typography } from '@mui/material';

import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { useState } from 'react';
import './mainContent.css';

// Card Imports
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import AddShoppingCartOutlinedIcon from '@mui/icons-material/AddShoppingCartOutlined';
import Rating from '@mui/material/Rating';

// Dialog import
import Dialog from '@mui/material/Dialog';
import { Close } from '@mui/icons-material';
import ProductDetails from './ProductDetails';

//* BackEnd Imports
import { useGetproductByNameQuery } from '../../Redux/product';

const Main = () => {
  const handleAlignment = (event, newAlignment) => {
    setmyData(newAlignment);
  };

  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  //! Start BackEnd
  const allProductAPI = 'products?populate=*';
  const menProductAPI = 'products?populate=*&filters[productCategory][$eq]=men';
  const womenProductAPI =
    'products?populate=*&filters[productCategory][$eq]=women';

  const [myData, setmyData] = useState(allProductAPI);

  const { data, error, isLoading } = useGetproductByNameQuery(myData);

  const [clickedProduct, setclickedProduct] = useState({});

  if (data) {
    return (
      <Container maxWidth={'xl'} sx={{ mt: 5, pb: 15 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent={{ xs: 'center', lg: 'space-between' }}
          alignItems={'center'}
        >
          <Box
            sx={{
              mb: { xs: 3, sm: 0 },
              textAlign: { xs: 'center', lg: 'left' },
            }}
          >
            <Typography variant="h6">Selected Product</Typography>
            <Typography variant="body1" fontWeight={300}>
              All Our Arraivle in a exclusive vrand selection
            </Typography>
          </Box>

          <ToggleButtonGroup
            color="error"
            value={myData}
            exclusive
            onChange={handleAlignment}
            aria-label="text alignment"
            sx={{
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 2,
              '.Mui-selected': {
                border: '1px solid rgba(233,69,96,0.5) !important',
                color: '#e94560 !important',
                bgcolor: 'initial !important',
              },
            }}
          >
            <ToggleButton
              className="myBtn"
              value={allProductAPI}
              aria-label="left aligned"
            >
              ALL PRODUCTS
            </ToggleButton>

            <ToggleButton
              className="myBtn"
              value={menProductAPI}
              aria-label="centered"
            >
              MEN CATEGORY
            </ToggleButton>

            <ToggleButton
              className="myBtn"
              value={womenProductAPI}
              aria-label="right aligned"
            >
              WOMEN CATEGORY
            </ToggleButton>
          </ToggleButtonGroup>
        </Stack>

        <Stack
          direction={'row'}
          flexWrap={'wrap'}
          gap={6}
          sx={{
            mt: 7,
            alignItems: { xs: 'center', sm: 'normal' },
            justifyContent: 'center',
          }}
        >
          {data.data.map((item, i) => {
            return (
              <Card
                key={i}
                sx={{
                  maxWidth: 333,
                  ':hover .MuiCardMedia-root': {
                    transition: '0.5s',
                    scale: 1.1,
                    rotate: '1deg',
                  },
                }}
              >
                <CardMedia
                  sx={{ height: 277 }}
                  image={`${import.meta.env.VITE_BASE_URL}${
                    item.productImage[0].url
                  }`}
                  title="green iguana"
                />

                <CardContent>
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    flexWrap={'wrap'}
                    alignItems={'center'}
                    justifyContent={'space-between'}
                  >
                    <Typography gutterBottom variant="h6" component="div">
                      {item.productTitle}
                    </Typography>

                    <Typography variant="subtitle1" component="p">
                      {item.productPrice}
                    </Typography>
                  </Stack>
                </CardContent>

                <Typography variant="body2" ml={3}>
                  {item.productDescription}
                </Typography>

                <CardActions sx={{ justifyContent: 'space-between' }}>
                  <Button
                    size="large"
                    sx={{ textTransform: 'capitalize' }}
                    onClick={() => {
                      handleClickOpen();
                      setclickedProduct(item);
                    }}
                  >
                    <AddShoppingCartOutlinedIcon
                      fontSize="small"
                      sx={{ mr: 1 }}
                    />
                    Add To Card
                  </Button>
                  <Stack spacing={1}>
                    <Rating
                      name="half-rating"
                      value={item.productRating}
                      precision={0.5}
                      readOnly
                    />
                  </Stack>
                </CardActions>
              </Card>
            );
          })}
        </Stack>

        <Dialog
          sx={{
            '.MuiPaper-root': { minWidth: { xs: '100%', md: 850 } },
          }}
          open={open}
          onClose={handleClose}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
        >
          <IconButton
            onClick={handleClose}
            aria-label="close"
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              transition: 'transform 300ms ease',
              '&:hover': { color: 'red', transform: 'rotate(180deg)' },
            }}
          >
            <Close />
          </IconButton>

          <ProductDetails item={clickedProduct} />
        </Dialog>
      </Container>
    );
  }

  if (error) {
    return <Typography variant="h6">ERROR.................</Typography>;
  }

  if (isLoading) {
    return <Typography variant="h6">LOADING.................</Typography>;
  }
};

export default Main;
