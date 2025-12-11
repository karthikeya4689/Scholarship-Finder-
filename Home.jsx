import React from 'react';
import { Box, Container, Typography, Button, Grid, Card, CardContent, useTheme } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import PersonIcon from '@mui/icons-material/Person';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import VerifiedIcon from '@mui/icons-material/Verified';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';

const Home = () => {
    const navigate = useNavigate();
    const theme = useTheme();

    const features = [
        {
            icon: <SearchIcon sx={{ fontSize: 48, color: 'primary.main' }} />,
            title: 'Smart Search',
            description: 'Find scholarships tailored to your background, field of study, and financial needs with our intelligent filtering system.'
        },
        {
            icon: <PersonIcon sx={{ fontSize: 48, color: 'primary.main' }} />,
            title: 'Personalized Recommendations',
            description: 'Create your profile and receive scholarship recommendations that match your unique qualifications and goals.'
        },
        {
            icon: <AccessTimeIcon sx={{ fontSize: 48, color: 'primary.main' }} />,
            title: 'Deadline Tracking',
            description: 'Never miss an opportunity. Track application deadlines and get reminders for your favorite scholarships.'
        },
        {
            icon: <VerifiedIcon sx={{ fontSize: 48, color: 'primary.main' }} />,
            title: 'Verified Opportunities',
            description: 'All scholarships are carefully curated and verified to ensure legitimacy and accessibility for students.'
        }
    ];

    const stats = [
        { number: '20+', label: 'Scholarships Available' },
        { number: '$500K+', label: 'Total Award Value' },
        { number: '100%', label: 'Free to Use' },
        { number: '24/7', label: 'Access Anytime' }
    ];

    return (
        <Box>
            {/* Hero Section */}
            <Box
                sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    py: { xs: 8, md: 12 },
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
                        pointerEvents: 'none'
                    }
                }}
            >
                <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
                    <Box className="fade-in" sx={{ textAlign: 'center', maxWidth: 800, mx: 'auto' }}>
                        <Typography
                            variant="h2"
                            component="h1"
                            gutterBottom
                            sx={{
                                fontWeight: 800,
                                fontSize: { xs: '2rem', sm: '2.5rem', md: '3.5rem' },
                                mb: 3,
                                textShadow: '0 2px 20px rgba(0,0,0,0.2)'
                            }}
                        >
                            Your Path to Education Starts Here
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{
                                mb: 4,
                                opacity: 0.95,
                                fontWeight: 400,
                                fontSize: { xs: '1rem', sm: '1.25rem', md: '1.5rem' },
                                lineHeight: 1.6
                            }}
                        >
                            Discover scholarship opportunities designed for underprivileged students.
                            Find funding that matches your background, goals, and dreams.
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Button
                                variant="contained"
                                size="large"
                                onClick={() => navigate('/search')}
                                startIcon={<SearchIcon />}
                                sx={{
                                    bgcolor: 'white',
                                    color: 'primary.main',
                                    px: 4,
                                    py: 1.5,
                                    fontSize: '1.1rem',
                                    fontWeight: 700,
                                    borderRadius: 'var(--radius-md)',
                                    textTransform: 'none',
                                    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                                    '&:hover': {
                                        bgcolor: 'rgba(255,255,255,0.95)',
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0 6px 25px rgba(0,0,0,0.3)'
                                    },
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                Search Scholarships
                            </Button>
                            <Button
                                variant="outlined"
                                size="large"
                                onClick={() => navigate('/profile')}
                                startIcon={<PersonIcon />}
                                sx={{
                                    borderColor: 'white',
                                    color: 'white',
                                    px: 4,
                                    py: 1.5,
                                    fontSize: '1.1rem',
                                    fontWeight: 700,
                                    borderRadius: 'var(--radius-md)',
                                    textTransform: 'none',
                                    borderWidth: 2,
                                    '&:hover': {
                                        borderColor: 'white',
                                        bgcolor: 'rgba(255,255,255,0.1)',
                                        borderWidth: 2,
                                        transform: 'translateY(-2px)'
                                    },
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                Create Profile
                            </Button>
                        </Box>
                    </Box>
                </Container>
            </Box>

            {/* Stats Section */}
            <Container maxWidth="lg" sx={{ mt: -4, mb: 8, position: 'relative', zIndex: 2 }}>
                <Grid container spacing={3}>
                    {stats.map((stat, index) => (
                        <Grid item xs={6} md={3} key={index}>
                            <Card
                                className="hover-lift"
                                sx={{
                                    textAlign: 'center',
                                    py: 3,
                                    borderRadius: 'var(--radius-lg)',
                                    background: 'white',
                                    boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                                }}
                            >
                                <Typography
                                    variant="h3"
                                    sx={{
                                        fontWeight: 800,
                                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        mb: 1
                                    }}
                                >
                                    {stat.number}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" fontWeight={600}>
                                    {stat.label}
                                </Typography>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>

            {/* Features Section */}
            <Container maxWidth="lg" sx={{ py: 8 }}>
                <Box sx={{ textAlign: 'center', mb: 6 }}>
                    <Typography
                        variant="h3"
                        gutterBottom
                        sx={{
                            fontWeight: 800,
                            fontSize: { xs: '1.75rem', md: '2.5rem' }
                        }}
                    >
                        Why Choose Scholarship Finder?
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
                        We're committed to making education accessible for everyone
                    </Typography>
                </Box>

                <Grid container spacing={4}>
                    {features.map((feature, index) => (
                        <Grid item xs={12} md={6} key={index}>
                            <Card
                                className="hover-lift"
                                sx={{
                                    height: '100%',
                                    p: 3,
                                    borderRadius: 'var(--radius-lg)',
                                    border: '1px solid rgba(0, 0, 0, 0.08)',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        borderColor: 'primary.main'
                                    }
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                                    <Box
                                        sx={{
                                            p: 2,
                                            borderRadius: 'var(--radius-md)',
                                            background: 'rgba(102, 126, 234, 0.1)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}
                                    >
                                        {feature.icon}
                                    </Box>
                                    <Box sx={{ flex: 1 }}>
                                        <Typography variant="h6" gutterBottom fontWeight={700}>
                                            {feature.title}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                                            {feature.description}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>

            {/* CTA Section */}
            <Box
                sx={{
                    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                    color: 'white',
                    py: 8,
                    mt: 8
                }}
            >
                <Container maxWidth="md" sx={{ textAlign: 'center' }}>
                    <Typography
                        variant="h3"
                        gutterBottom
                        sx={{
                            fontWeight: 800,
                            fontSize: { xs: '1.75rem', md: '2.5rem' },
                            mb: 2
                        }}
                    >
                        Ready to Find Your Scholarship?
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 4, opacity: 0.95 }}>
                        Join thousands of students who have found funding for their education
                    </Typography>
                    <Button
                        variant="contained"
                        size="large"
                        onClick={() => navigate('/search')}
                        startIcon={<TrendingUpIcon />}
                        sx={{
                            bgcolor: 'white',
                            color: 'primary.main',
                            px: 5,
                            py: 2,
                            fontSize: '1.1rem',
                            fontWeight: 700,
                            borderRadius: 'var(--radius-md)',
                            textTransform: 'none',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                            '&:hover': {
                                bgcolor: 'rgba(255,255,255,0.95)',
                                transform: 'translateY(-2px)',
                                boxShadow: '0 6px 25px rgba(0,0,0,0.3)'
                            }
                        }}
                    >
                        Get Started Now
                    </Button>
                </Container>
            </Box>
        </Box>
    );
};

export default Home;
