import React, { useState } from 'react';
import {
    Box,
    Typography,
    FormControl,
    FormLabel,
    FormGroup,
    FormControlLabel,
    Checkbox,
    Button,
    Divider,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Chip,
    useMediaQuery,
    useTheme,
    Drawer
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import FilterListIcon from '@mui/icons-material/FilterList';
import ClearIcon from '@mui/icons-material/Clear';

const FilterPanel = ({ filters, onFilterChange, onClearFilters }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [mobileOpen, setMobileOpen] = useState(false);

    const filterOptions = {
        income_level: ['Low-income', 'First-generation', 'Any'],
        field_of_study: ['STEM', 'Arts', 'Business', 'Healthcare', 'Education', 'Social Sciences', 'Any'],
        location: ['National', 'California', 'Texas', 'New York', 'Midwest'],
        ethnicity: ['Minority', 'Black', 'Latinx', 'LGBTQ+', 'AAPI', 'Native American', 'Any'],
        award_type: ['Full Tuition', 'Partial Tuition'],
    };

    const handleCheckboxChange = (category, value) => {
        const currentValues = filters[category] || [];
        const newValues = currentValues.includes(value)
            ? currentValues.filter(v => v !== value)
            : [...currentValues, value];

        onFilterChange({ ...filters, [category]: newValues });
    };

    const getActiveFilterCount = () => {
        return Object.values(filters).reduce((count, values) => count + (values?.length || 0), 0);
    };

    const FilterContent = () => (
        <Box sx={{ p: isMobile ? 2 : 0 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" fontWeight={700}>
                    Filters
                    {getActiveFilterCount() > 0 && (
                        <Chip
                            label={getActiveFilterCount()}
                            size="small"
                            color="primary"
                            sx={{ ml: 1 }}
                        />
                    )}
                </Typography>
                {getActiveFilterCount() > 0 && (
                    <Button
                        size="small"
                        startIcon={<ClearIcon />}
                        onClick={onClearFilters}
                        sx={{ textTransform: 'none' }}
                    >
                        Clear All
                    </Button>
                )}
            </Box>

            <Divider sx={{ mb: 2 }} />

            {Object.entries(filterOptions).map(([category, options]) => (
                <Accordion
                    key={category}
                    defaultExpanded
                    elevation={0}
                    sx={{
                        '&:before': { display: 'none' },
                        mb: 1,
                        border: '1px solid rgba(0, 0, 0, 0.08)',
                        borderRadius: 'var(--radius-md) !important',
                        '&.Mui-expanded': {
                            margin: '0 0 8px 0'
                        }
                    }}
                >
                    <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        sx={{
                            '& .MuiAccordionSummary-content': {
                                my: 1
                            }
                        }}
                    >
                        <Typography fontWeight={600} sx={{ textTransform: 'capitalize' }}>
                            {category.replace(/_/g, ' ')}
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <FormControl component="fieldset" fullWidth>
                            <FormGroup>
                                {options.map((option) => (
                                    <FormControlLabel
                                        key={option}
                                        control={
                                            <Checkbox
                                                checked={filters[category]?.includes(option) || false}
                                                onChange={() => handleCheckboxChange(category, option)}
                                                size="small"
                                            />
                                        }
                                        label={option}
                                        sx={{
                                            '& .MuiFormControlLabel-label': {
                                                fontSize: '0.9rem'
                                            }
                                        }}
                                    />
                                ))}
                            </FormGroup>
                        </FormControl>
                    </AccordionDetails>
                </Accordion>
            ))}
        </Box>
    );

    if (isMobile) {
        return (
            <>
                <Button
                    variant="outlined"
                    startIcon={<FilterListIcon />}
                    onClick={() => setMobileOpen(true)}
                    fullWidth
                    sx={{
                        mb: 2,
                        borderRadius: 'var(--radius-md)',
                        textTransform: 'none',
                        fontWeight: 600
                    }}
                >
                    Filters {getActiveFilterCount() > 0 && `(${getActiveFilterCount()})`}
                </Button>
                <Drawer
                    anchor="right"
                    open={mobileOpen}
                    onClose={() => setMobileOpen(false)}
                    sx={{
                        '& .MuiDrawer-paper': {
                            width: '80%',
                            maxWidth: 360
                        }
                    }}
                >
                    <FilterContent />
                </Drawer>
            </>
        );
    }

    return (
        <Box
            sx={{
                position: 'sticky',
                top: 80,
                p: 3,
                bgcolor: 'background.paper',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid rgba(0, 0, 0, 0.08)',
                maxHeight: 'calc(100vh - 100px)',
                overflowY: 'auto'
            }}
        >
            <FilterContent />
        </Box>
    );
};

export default FilterPanel;
