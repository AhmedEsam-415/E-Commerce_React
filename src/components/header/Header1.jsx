import { useTheme } from '@emotion/react';
import { Box, Container, IconButton, Stack, Typography } from '@mui/material';

//# Import Icons
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import XIcon from '@mui/icons-material/X';
import FacebookOutlinedIcon from '@mui/icons-material/FacebookOutlined';
import InstagramIcon from '@mui/icons-material/Instagram';

//# Import MUI Select
import { useState } from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

//# Import Languages Name
import { languages } from './data/languages-name';

const Header1 = ({ toggleMode }) => {
  const theme = useTheme();
  const [age, setAge] = useState('');

  const handleChange = (event) => {
    setAge(event.target.value);
  };

  return (
    <Box
      sx={{
        bgcolor: '#2B3445',
        borderBottomRightRadius: 10,
        borderBottomLeftRadius: 10,
      }}
    >
      <Container maxWidth="xl">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          alignItems="center"
          p={{ xs: 1, sm: 2 }}
          spacing={{ xs: 1, sm: 2 }}
        >
          <Typography
            variant="body2"
            sx={{
              mr: { xs: 0, sm: 3 },
              p: '3px 10px',
              bgcolor: '#D23f57',
              borderRadius: '12px',
              fontSize: { xs: '10px', sm: '12px' },
              fontWeight: 700,
              color: '#fff',
              mb: { xs: 0.5, sm: 0 },
            }}
          >
            HOT
          </Typography>

          {/*//& hide long promo text on very small screens */}
          <Typography
            variant="body2"
            sx={{
              fontSize: { xs: '0.75rem', sm: '0.875rem' },
              fontWeight: 300,
              color: '#fff',
              display: { xs: 'none', sm: 'block' },
            }}
          >
            Free Express shopping on orders over $200
          </Typography>

          <Box flexGrow={1} />

          {/*//& Dark / Light Mode Toggle */}
          <IconButton
            size="small"
            onClick={toggleMode}
            sx={{ color: 'white', ml: { xs: 0, sm: 1 } }}
          >
            {theme.palette.mode === 'light' ? (
              <LightModeOutlinedIcon sx={{ fontSize: { xs: 18, sm: 20 } }} />
            ) : (
              <DarkModeOutlinedIcon sx={{ fontSize: { xs: 18, sm: 20 } }} />
            )}
          </IconButton>

          {/*//& Language Select - hide on xs to save space */}
          <FormControl
            sx={{
              m: 1,
              minWidth: 120,
              svg: { color: 'white' },
              display: { xs: 'none', sm: 'inline-flex' },
            }}
            size="small"
          >
            <InputLabel
              id="demo-simple-select-autowidth-label"
              sx={{ color: 'white', fontSize: { xs: '0.7rem', sm: '0.85rem' } }}
            >
              language
            </InputLabel>
            <Select
              labelId="demo-simple-select-autowidth-label"
              id="demo-simple-select-autowidth"
              value={age}
              onChange={handleChange}
              autoWidth
              label="language"
              sx={{ color: 'white', fontSize: { xs: '0.7rem', sm: '0.85rem' } }}
            >
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              {languages.map((item, index) => (
                <MenuItem key={index} value={index}>
                  {item.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/*//& Social Media Icons - smaller on xs, hide X on very small screens */}
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton
              size="small"
              sx={{ color: 'white', display: { sm: 'inline-flex' } }}
            >
              <XIcon sx={{ fontSize: 16 }} />
            </IconButton>
            <IconButton size="small" sx={{ color: 'white', mx: 0.5 }}>
              <FacebookOutlinedIcon sx={{ fontSize: { xs: 16, sm: 18 } }} />
            </IconButton>
            <IconButton size="small" sx={{ color: 'white' }}>
              <InstagramIcon sx={{ fontSize: { xs: 16, sm: 18 } }} />
            </IconButton>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default Header1;
