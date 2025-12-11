import React, { useState, useEffect } from 'react';
import {
    Box,
    Container,
    Typography,
    TextField,
    Grid,
    InputAdornment,
    CircularProgress,
    Alert,
    Chip,
    Paper
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { getScholarships } from '../services/api';
import ScholarshipCard from '../components/ScholarshipCard';
import FilterPanel from '../components/FilterPanel';
import { useUser } from '../context/UserContext';

const ScholarshipSearch = () => {
    const [scholarships, setScholarships] = useState([]);
    const [filteredScholarships, setFilteredScholarships] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filters, setFilters] = useState({
        income_level: [],
        field_of_study: [],
        location: [],
        ethnicity: [],
        award_type: []
    });
    const { searchPreferences } = useUser();

    useEffect(() => {
        fetchScholarships();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [scholarships, searchQuery, filters]);

    const fetchScholarships = async () => {
        try {
            setLoading(true);
            const data = await getScholarships();
            setScholarships(data);
            setError(null);
        } catch (err) {
            setError('Failed to load scholarships. Please try again later.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const applyFilters = () => {
        let result = [...scholarships];

        // Apply search query
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            result = result.filter(
                (scholarship) =>
                    scholarship.name.toLowerCase().includes(query) ||
                    scholarship.description.toLowerCase().includes(query) ||
                    scholarship.field_of_study.toLowerCase().includes(query) ||
                    scholarship.eligibility.toLowerCase().includes(query)
            );
        }

        // Apply filters
        Object.entries(filters).forEach(([key, values]) => {
            if (values.length > 0) {
                result = result.filter((scholarship) => {
                    const scholarshipValue = scholarship[key];
                    return values.some(value => {
                        if (value === 'Any') return true;
                        return scholarshipValue && scholarshipValue.includes(value);
                    });
                });
            }
        });

        setFilteredScholarships(result);
    };

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
    };

    const handleClearFilters = () => {
        setFilters({
            income_level: [],
            field_of_study: [],
            location: [],
            ethnicity: [],
            award_type: []
        });
        setSearchQuery('');
    };

    const getActiveFilters = () => {
        const active = [];
        Object.entries(filters).forEach(([key, values]) => {
            values.forEach(value => {
                active.push({ category: key, value });
            });
        });
        return active;
    };

    const removeFilter = (category, value) => {
        setFilters({
            ...filters,
            [category]: filters[category].filter(v => v !== value)
        });
    };

    return (
        <Box sx={{ bgcolor: 'var(--light-bg)', minHeight: '100vh', py: 4 }}>
            <Container maxWidth="xl">
                {/* Header */}
                <Box sx={{ mb: 4 }}>
                    <Typography
                        variant="h3"
                        gutterBottom
                        sx={{
                            fontWeight: 800,
                            fontSize: { xs: '1.75rem', md: '2.5rem' },
                            mb: 1
                        }}
                    >
                        Find Your Perfect Scholarship
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
                        Search and filter from {scholarships.length} available opportunities
                    </Typography>

                    {/* Search Bar */}
                    <TextField
                        fullWidth
                        placeholder="Search scholarships by name, field, or keywords..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon />
                                </InputAdornment>
                            ),
                        }}
                        sx={{
                            bgcolor: 'white',
                            borderRadius: 'var(--radius-md)',
                            '& .MuiOutlinedInput-root': {
                                borderRadius: 'var(--radius-md)',
                                '&:hover fieldset': {
                                    borderColor: 'primary.main',
                                },
                            },
                        }}
                    />
                </Box>

                {/* Active Filters */}
                {getActiveFilters().length > 0 && (
                    <Paper
                        sx={{
                            p: 2,
                            mb: 3,
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid rgba(0, 0, 0, 0.08)'
                        }}
                    >
                        <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1 }}>
                            Active Filters:
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                            {getActiveFilters().map((filter, index) => (
                                <Chip
                                    key={index}
                                    label={`${filter.category.replace(/_/g, ' ')}: ${filter.value}`}
                                    onDelete={() => removeFilter(filter.category, filter.value)}
                                    color="primary"
                                    variant="outlined"
                                    size="small"
                                />
                            ))}
                        </Box>
                    </Paper>
                )}

                {/* Main Content */}
                <Grid container spacing={3}>
                    {/* Filters Sidebar */}
                    <Grid item xs={12} md={3}>
                        <FilterPanel
                            filters={filters}
                            onFilterChange={handleFilterChange}
                            onClearFilters={handleClearFilters}
                        />
                    </Grid>

                    {/* Results */}
                    <Grid item xs={12} md={9}>
                        {loading ? (
                            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                                <CircularProgress size={60} />
                            </Box>
                        ) : error ? (
                            <Alert severity="error" sx={{ borderRadius: 'var(--radius-md)' }}>
                                {error}
                            </Alert>
                        ) : (
                            <>
                                <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                                    {filteredScholarships.length} {filteredScholarships.length === 1 ? 'Scholarship' : 'Scholarships'} Found
                                </Typography>

                                {filteredScholarships.length === 0 ? (
                                    <Paper
                                        sx={{
                                            p: 6,
                                            textAlign: 'center',
                                            borderRadius: 'var(--radius-lg)',
                                            border: '1px solid rgba(0, 0, 0, 0.08)'
                                        }}
                                    >
                                        <Typography variant="h6" gutterBottom>
                                            No scholarships found
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Try adjusting your filters or search query
                                        </Typography>
                                    </Paper>
                                ) : (
                                    <Grid container spacing={3}>
                                        {filteredScholarships.map((scholarship) => (
                                            <Grid item xs={12} sm={6} lg={4} key={scholarship.id}>
                                                <ScholarshipCard scholarship={scholarship} />
                                            </Grid>
                                        ))}
                                    </Grid>
                                )}
                            </>
                        )}
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default ScholarshipSearch;
