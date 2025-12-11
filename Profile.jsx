import React, { useState, useEffect } from 'react';
import {
    Box,
    Container,
    Typography,
    TextField,
    Button,
    Paper,
    Grid,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Divider,
    Card,
    CardContent,
    Alert
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import PersonIcon from '@mui/icons-material/Person';
import { useUser } from '../context/UserContext';
import { toast } from 'react-toastify';
import ScholarshipCard from '../components/ScholarshipCard';
import { getScholarships } from '../services/api';

const Profile = () => {
    const { user, updateUser, favorites } = useUser();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        income_level: '',
        field_of_study: '',
        location: '',
        ethnicity: ''
    });
    const [favoriteScholarships, setFavoriteScholarships] = useState([]);
    const [recommendations, setRecommendations] = useState([]);
    const [allScholarships, setAllScholarships] = useState([]);

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                income_level: user.income_level || '',
                field_of_study: user.field_of_study || '',
                location: user.location || '',
                ethnicity: user.ethnicity || ''
            });
        }
    }, [user]);

    useEffect(() => {
        fetchScholarships();
    }, []);

    useEffect(() => {
        if (allScholarships.length > 0) {
            loadFavoriteScholarships();
            generateRecommendations();
        }
    }, [favorites, allScholarships, formData]);

    const fetchScholarships = async () => {
        try {
            const data = await getScholarships();
            setAllScholarships(data);
        } catch (err) {
            console.error('Failed to fetch scholarships:', err);
        }
    };

    const loadFavoriteScholarships = () => {
        const favScholarships = allScholarships.filter(s => favorites.includes(s.id));
        setFavoriteScholarships(favScholarships);
    };

    const generateRecommendations = () => {
        if (!formData.income_level && !formData.field_of_study && !formData.location && !formData.ethnicity) {
            setRecommendations([]);
            return;
        }

        const scored = allScholarships.map(scholarship => {
            let score = 0;

            if (formData.income_level && scholarship.income_level) {
                if (scholarship.income_level.includes(formData.income_level) || scholarship.income_level.includes('Any')) {
                    score += 3;
                }
            }

            if (formData.field_of_study && scholarship.field_of_study) {
                if (scholarship.field_of_study === formData.field_of_study || scholarship.field_of_study === 'Any') {
                    score += 3;
                }
            }

            if (formData.location && scholarship.location) {
                if (scholarship.location === formData.location || scholarship.location === 'National') {
                    score += 2;
                }
            }

            if (formData.ethnicity && scholarship.ethnicity) {
                if (scholarship.ethnicity.includes(formData.ethnicity) || scholarship.ethnicity.includes('Any')) {
                    score += 2;
                }
            }

            return { ...scholarship, score };
        });

        const recommended = scored
            .filter(s => s.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 6);

        setRecommendations(recommended);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        updateUser({
            ...formData,
            id: user?.id || 1,
            created_at: user?.created_at || new Date().toISOString()
        });
        toast.success('Profile saved successfully!');
    };

    return (
        <Box sx={{ bgcolor: 'var(--light-bg)', minHeight: '100vh', py: 4 }}>
            <Container maxWidth="lg">
                <Box sx={{ mb: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                        <PersonIcon sx={{ fontSize: 40, color: 'primary.main' }} />
                        <Typography
                            variant="h3"
                            sx={{
                                fontWeight: 800,
                                fontSize: { xs: '1.75rem', md: '2.5rem' }
                            }}
                        >
                            My Profile
                        </Typography>
                    </Box>
                    <Typography variant="h6" color="text.secondary">
                        Manage your information and track your scholarships
                    </Typography>
                </Box>

                <Grid container spacing={4}>
                    {/* Profile Form */}
                    <Grid item xs={12} md={6}>
                        <Paper
                            sx={{
                                p: 4,
                                borderRadius: 'var(--radius-lg)',
                                border: '1px solid rgba(0, 0, 0, 0.08)'
                            }}
                        >
                            <Typography variant="h5" gutterBottom fontWeight={700} sx={{ mb: 3 }}>
                                Personal Information
                            </Typography>

                            <form onSubmit={handleSubmit}>
                                <Grid container spacing={3}>
                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Full Name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </Grid>

                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Email"
                                            name="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </Grid>

                                    <Grid item xs={12}>
                                        <FormControl fullWidth>
                                            <InputLabel>Income Level</InputLabel>
                                            <Select
                                                name="income_level"
                                                value={formData.income_level}
                                                onChange={handleChange}
                                                label="Income Level"
                                            >
                                                <MenuItem value="">Select...</MenuItem>
                                                <MenuItem value="Low-income">Low-income</MenuItem>
                                                <MenuItem value="First-generation">First-generation</MenuItem>
                                                <MenuItem value="Any">Any</MenuItem>
                                            </Select>
                                        </FormControl>
                                    </Grid>

                                    <Grid item xs={12}>
                                        <FormControl fullWidth>
                                            <InputLabel>Field of Study</InputLabel>
                                            <Select
                                                name="field_of_study"
                                                value={formData.field_of_study}
                                                onChange={handleChange}
                                                label="Field of Study"
                                            >
                                                <MenuItem value="">Select...</MenuItem>
                                                <MenuItem value="STEM">STEM</MenuItem>
                                                <MenuItem value="Arts">Arts</MenuItem>
                                                <MenuItem value="Business">Business</MenuItem>
                                                <MenuItem value="Healthcare">Healthcare</MenuItem>
                                                <MenuItem value="Education">Education</MenuItem>
                                                <MenuItem value="Social Sciences">Social Sciences</MenuItem>
                                                <MenuItem value="Any">Any</MenuItem>
                                            </Select>
                                        </FormControl>
                                    </Grid>

                                    <Grid item xs={12}>
                                        <FormControl fullWidth>
                                            <InputLabel>Location</InputLabel>
                                            <Select
                                                name="location"
                                                value={formData.location}
                                                onChange={handleChange}
                                                label="Location"
                                            >
                                                <MenuItem value="">Select...</MenuItem>
                                                <MenuItem value="National">National</MenuItem>
                                                <MenuItem value="California">California</MenuItem>
                                                <MenuItem value="Texas">Texas</MenuItem>
                                                <MenuItem value="New York">New York</MenuItem>
                                                <MenuItem value="Midwest">Midwest</MenuItem>
                                            </Select>
                                        </FormControl>
                                    </Grid>

                                    <Grid item xs={12}>
                                        <FormControl fullWidth>
                                            <InputLabel>Ethnicity/Community</InputLabel>
                                            <Select
                                                name="ethnicity"
                                                value={formData.ethnicity}
                                                onChange={handleChange}
                                                label="Ethnicity/Community"
                                            >
                                                <MenuItem value="">Select...</MenuItem>
                                                <MenuItem value="Minority">Minority</MenuItem>
                                                <MenuItem value="Black">Black/African American</MenuItem>
                                                <MenuItem value="Latinx">Latinx/Hispanic</MenuItem>
                                                <MenuItem value="LGBTQ+">LGBTQ+</MenuItem>
                                                <MenuItem value="AAPI">Asian American/Pacific Islander</MenuItem>
                                                <MenuItem value="Native American">Native American</MenuItem>
                                                <MenuItem value="Any">Any</MenuItem>
                                            </Select>
                                        </FormControl>
                                    </Grid>

                                    <Grid item xs={12}>
                                        <Button
                                            type="submit"
                                            variant="contained"
                                            fullWidth
                                            size="large"
                                            startIcon={<SaveIcon />}
                                            sx={{
                                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                                color: 'white',
                                                py: 1.5,
                                                fontWeight: 700,
                                                borderRadius: 'var(--radius-md)',
                                                textTransform: 'none',
                                                fontSize: '1rem',
                                                '&:hover': {
                                                    background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)'
                                                }
                                            }}
                                        >
                                            Save Profile
                                        </Button>
                                    </Grid>
                                </Grid>
                            </form>
                        </Paper>
                    </Grid>

                    {/* Recommendations */}
                    <Grid item xs={12} md={6}>
                        <Paper
                            sx={{
                                p: 4,
                                borderRadius: 'var(--radius-lg)',
                                border: '1px solid rgba(0, 0, 0, 0.08)',
                                mb: 3
                            }}
                        >
                            <Typography variant="h5" gutterBottom fontWeight={700} sx={{ mb: 2 }}>
                                Personalized Recommendations
                            </Typography>

                            {recommendations.length === 0 ? (
                                <Alert severity="info" sx={{ borderRadius: 'var(--radius-md)' }}>
                                    Complete your profile to get personalized scholarship recommendations!
                                </Alert>
                            ) : (
                                <Box>
                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                        Based on your profile, we found {recommendations.length} scholarships that match your criteria
                                    </Typography>
                                    <Grid container spacing={2}>
                                        {recommendations.slice(0, 3).map((scholarship) => (
                                            <Grid item xs={12} key={scholarship.id}>
                                                <Card
                                                    sx={{
                                                        borderRadius: 'var(--radius-md)',
                                                        border: '1px solid rgba(0, 0, 0, 0.08)',
                                                        '&:hover': {
                                                            borderColor: 'primary.main'
                                                        }
                                                    }}
                                                >
                                                    <CardContent>
                                                        <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                                                            {scholarship.name}
                                                        </Typography>
                                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                                            {scholarship.award_amount}
                                                        </Typography>
                                                        <Button
                                                            size="small"
                                                            variant="outlined"
                                                            onClick={() => window.location.href = `/scholarship/${scholarship.id}`}
                                                            sx={{ textTransform: 'none' }}
                                                        >
                                                            View Details
                                                        </Button>
                                                    </CardContent>
                                                </Card>
                                            </Grid>
                                        ))}
                                    </Grid>
                                </Box>
                            )}
                        </Paper>
                    </Grid>
                </Grid>

                {/* Favorite Scholarships */}
                {favoriteScholarships.length > 0 && (
                    <Box sx={{ mt: 4 }}>
                        <Typography variant="h5" gutterBottom fontWeight={700} sx={{ mb: 3 }}>
                            My Favorite Scholarships ({favoriteScholarships.length})
                        </Typography>
                        <Grid container spacing={3}>
                            {favoriteScholarships.map((scholarship) => (
                                <Grid item xs={12} sm={6} md={4} key={scholarship.id}>
                                    <ScholarshipCard scholarship={scholarship} />
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                )}
            </Container>
        </Box>
    );
};

export default Profile;
