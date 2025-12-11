import React, { useState, useEffect } from 'react';
import {
    Box,
    Container,
    Typography,
    Button,
    Chip,
    Paper,
    Grid,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    CircularProgress,
    Alert,
    Divider,
    IconButton
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import SchoolIcon from '@mui/icons-material/School';
import BusinessIcon from '@mui/icons-material/Business';
import { getScholarshipById } from '../services/api';
import { useUser } from '../context/UserContext';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

const ScholarshipDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [scholarship, setScholarship] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { isFavorite, addFavorite, removeFavorite } = useUser();

    useEffect(() => {
        fetchScholarship();
    }, [id]);

    const fetchScholarship = async () => {
        try {
            setLoading(true);
            const data = await getScholarshipById(id);
            setScholarship(data);
            setError(null);
        } catch (err) {
            setError('Failed to load scholarship details. Please try again later.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleFavoriteClick = () => {
        if (isFavorite(scholarship.id)) {
            removeFavorite(scholarship.id);
            toast.info('Removed from favorites');
        } else {
            addFavorite(scholarship.id);
            toast.success('Added to favorites!');
        }
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
                <CircularProgress size={60} />
            </Box>
        );
    }

    if (error || !scholarship) {
        return (
            <Container maxWidth="md" sx={{ py: 4 }}>
                <Alert severity="error" sx={{ borderRadius: 'var(--radius-md)' }}>
                    {error || 'Scholarship not found'}
                </Alert>
                <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/search')} sx={{ mt: 2 }}>
                    Back to Search
                </Button>
            </Container>
        );
    }

    const favorite = isFavorite(scholarship.id);

    return (
        <Box sx={{ bgcolor: 'var(--light-bg)', minHeight: '100vh', py: 4 }}>
            <Container maxWidth="lg">
                {/* Back Button */}
                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate('/search')}
                    sx={{ mb: 3, textTransform: 'none', fontWeight: 600 }}
                >
                    Back to Search
                </Button>

                <Grid container spacing={4}>
                    {/* Main Content */}
                    <Grid item xs={12} md={8}>
                        <Paper
                            sx={{
                                p: 4,
                                borderRadius: 'var(--radius-lg)',
                                border: '1px solid rgba(0, 0, 0, 0.08)'
                            }}
                        >
                            {/* Header */}
                            <Box sx={{ mb: 3 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                                    <Typography
                                        variant="h4"
                                        sx={{
                                            fontWeight: 800,
                                            fontSize: { xs: '1.5rem', md: '2rem' },
                                            pr: 2
                                        }}
                                    >
                                        {scholarship.name}
                                    </Typography>
                                    <IconButton
                                        onClick={handleFavoriteClick}
                                        sx={{
                                            bgcolor: 'background.paper',
                                            boxShadow: 1,
                                            '&:hover': {
                                                bgcolor: 'background.paper',
                                                transform: 'scale(1.1)'
                                            }
                                        }}
                                    >
                                        {favorite ? (
                                            <FavoriteIcon sx={{ color: 'error.main' }} />
                                        ) : (
                                            <FavoriteBorderIcon />
                                        )}
                                    </IconButton>
                                </Box>

                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                                    <Chip
                                        label={scholarship.award_amount}
                                        sx={{
                                            background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                            color: 'white',
                                            fontWeight: 600
                                        }}
                                    />
                                    <Chip label={scholarship.field_of_study} color="primary" variant="outlined" />
                                    <Chip label={scholarship.award_type} color="secondary" variant="outlined" />
                                </Box>
                            </Box>

                            <Divider sx={{ my: 3 }} />

                            {/* Description */}
                            <Box sx={{ mb: 4 }}>
                                <Typography variant="h6" gutterBottom fontWeight={700}>
                                    About This Scholarship
                                </Typography>
                                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                                    {scholarship.description}
                                </Typography>
                            </Box>

                            {/* Eligibility */}
                            <Box sx={{ mb: 4 }}>
                                <Typography variant="h6" gutterBottom fontWeight={700}>
                                    Eligibility Requirements
                                </Typography>
                                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                                    {scholarship.eligibility}
                                </Typography>
                            </Box>

                            {/* Requirements */}
                            <Box sx={{ mb: 4 }}>
                                <Typography variant="h6" gutterBottom fontWeight={700}>
                                    Application Requirements
                                </Typography>
                                <List>
                                    {scholarship.requirements.map((req, index) => (
                                        <ListItem key={index} sx={{ px: 0 }}>
                                            <ListItemIcon>
                                                <CheckCircleIcon color="success" />
                                            </ListItemIcon>
                                            <ListItemText primary={req} />
                                        </ListItem>
                                    ))}
                                </List>
                            </Box>

                            {/* Provider Info */}
                            <Box
                                sx={{
                                    p: 3,
                                    borderRadius: 'var(--radius-md)',
                                    bgcolor: 'rgba(102, 126, 234, 0.05)',
                                    border: '1px solid rgba(102, 126, 234, 0.2)'
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                    <BusinessIcon color="primary" />
                                    <Typography variant="h6" fontWeight={700}>
                                        Scholarship Provider
                                    </Typography>
                                </Box>
                                <Typography variant="body1" color="text.secondary">
                                    {scholarship.provider}
                                </Typography>
                            </Box>
                        </Paper>
                    </Grid>

                    {/* Sidebar */}
                    <Grid item xs={12} md={4}>
                        <Paper
                            sx={{
                                p: 3,
                                borderRadius: 'var(--radius-lg)',
                                border: '1px solid rgba(0, 0, 0, 0.08)',
                                position: 'sticky',
                                top: 80
                            }}
                        >
                            <Typography variant="h6" gutterBottom fontWeight={700}>
                                Quick Info
                            </Typography>

                            <Box sx={{ my: 3 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                                    <AttachMoneyIcon color="primary" />
                                    <Box>
                                        <Typography variant="caption" color="text.secondary">
                                            Award Amount
                                        </Typography>
                                        <Typography variant="body1" fontWeight={600}>
                                            {scholarship.award_amount}
                                        </Typography>
                                    </Box>
                                </Box>

                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                                    <AccessTimeIcon color="error" />
                                    <Box>
                                        <Typography variant="caption" color="text.secondary">
                                            Deadline
                                        </Typography>
                                        <Typography variant="body1" fontWeight={600}>
                                            {format(new Date(scholarship.deadline), 'MMMM dd, yyyy')}
                                        </Typography>
                                    </Box>
                                </Box>

                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                                    <LocationOnIcon color="primary" />
                                    <Box>
                                        <Typography variant="caption" color="text.secondary">
                                            Location
                                        </Typography>
                                        <Typography variant="body1" fontWeight={600}>
                                            {scholarship.location}
                                        </Typography>
                                    </Box>
                                </Box>

                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                                    <SchoolIcon color="primary" />
                                    <Box>
                                        <Typography variant="caption" color="text.secondary">
                                            Field of Study
                                        </Typography>
                                        <Typography variant="body1" fontWeight={600}>
                                            {scholarship.field_of_study}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>

                            <Divider sx={{ my: 3 }} />

                            <Button
                                variant="contained"
                                fullWidth
                                size="large"
                                endIcon={<OpenInNewIcon />}
                                href={scholarship.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                sx={{
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    color: 'white',
                                    py: 1.5,
                                    fontWeight: 700,
                                    borderRadius: 'var(--radius-md)',
                                    textTransform: 'none',
                                    fontSize: '1rem',
                                    '&:hover': {
                                        background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0 6px 20px rgba(102, 126, 234, 0.4)'
                                    },
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                Apply Now
                            </Button>
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default ScholarshipDetails;
