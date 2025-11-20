import {
  Badge,
  Box,
  Container,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import { useState } from 'react';

//# Icons
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import Person2OutlinedIcon from '@mui/icons-material/Person2Outlined';

//# Select Box
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

//# Search Bar
import SearchIcon from '@mui/icons-material/Search';
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor:
    theme.palette.mode === 'light'
      ? alpha(theme.palette.common.black, 0.15)
      : alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor:
      theme.palette.mode === 'light'
        ? alpha(theme.palette.common.black, 0.25)
        : alpha(theme.palette.common.white, 0.25),
  },
  cursor: 'pointer',
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '100%',
    },
  },
}));

const Header2 = () => {
  const [age, setAge] = useState('');

  const handleChange = (event) => {
    setAge(event.target.value);
  };
  return (
    <Container
      maxWidth="xl"
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        py: 2,
        flexWrap: 'wrap',
        gap: 1,
      }}
    >
      <Stack
        direction="row"
        spacing={1}
        alignItems="center"
        sx={{ minWidth: 0 }}
      >
        <ShoppingCartOutlinedIcon />
        <Typography
          variant="body2"
          sx={{ display: { xs: 'none', sm: 'block' } }}
        >
          E-Commerce
        </Typography>
      </Stack>

      <Search
        sx={{
          borderRadius: 2,
          flexGrow: 0.9,
          order: { xs: 3, sm: 2 },
          width: { xs: '100%', sm: 'auto' },
          mx: { xs: 0, sm: 2 },
          mt: { xs: 1, sm: 0 },
          position: 'relative',
          alignItems: 'center',
          display: 'flex',
          p: 0.9,
        }}
      >
        <SearchIconWrapper sx={{ p: 0 }}>
          <SearchIcon />
        </SearchIconWrapper>

        <StyledInputBase
          placeholder="Search…"
          inputProps={{ 'aria-label': 'search' }}
          sx={{
            width: { xs: 'calc(100% - 150px)', sm: 'calc(100% - 240px)' },
          }}
        />

        {/*//@ right-aligned select inside the search box */}
        <Box
          sx={{
            width: { xs: 150, sm: 240 },
            position: 'absolute',
            right: 0,
            top: 0,
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pr: 1,
            pointerEvents: 'auto', // allow clicks on the select
            borderLeft: (theme) =>
              `1px solid ${
                theme.palette.mode === 'light'
                  ? alpha(theme.palette.common.black, 0.15)
                  : alpha(theme.palette.common.white, 0.15)
              }`,
          }}
        >
          <FormControl
            variant="standard"
            sx={{
              minWidth: 80,
              // remove visual chrome so it blends with the search box
              '& .MuiInputBase-root': { background: 'transparent' },
              '& .MuiSelect-select': { paddingRight: 0, paddingLeft: 1 },
            }}
          >
            <Select
              labelId="demo-simple-select-autowidth-label"
              id="demo-simple-select-autowidth"
              value={age}
              onChange={handleChange}
              autoWidth
              displayEmpty
              input={<InputBase />} // remove underline/border
              sx={{
                color: 'inherit',
                background: 'transparent',
                // keep select visually transparent so hover comes from Search
                '&:hover': { background: 'transparent' },
                // remove inner outlines
                '& .MuiSelect-select:focus': { background: 'transparent' },
              }}
            >
              <MenuItem value="">
                <em>All Categories</em>
              </MenuItem>
              <MenuItem value={20}>CAR</MenuItem>
              <MenuItem value={21}>Clothes</MenuItem>
              <MenuItem value={22}>Electronics</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Search>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          order: { xs: 2, sm: 3 },
        }}
      >
        <IconButton size="small" aria-label="cart">
          <Badge badgeContent={3} color="primary">
            <ShoppingCartOutlinedIcon />
          </Badge>
        </IconButton>

        <IconButton size="small" aria-label="account">
          <Person2OutlinedIcon />
        </IconButton>
      </Box>
    </Container>
  );
};

export default Header2;
