import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Alert,
} from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { registerUser } from '../../api/client';
import { useTheme } from '../../context/ThemeContext';
import { scale, verticalScale, scaleFont, moderateScale } from '../../utils/responsive';

const RegisterSchema = Yup.object().shape({
    firstName: Yup.string()
        .min(2, 'First name must be at least 2 characters')
        .required('First name is required'),
    lastName: Yup.string()
        .min(2, 'Last name must be at least 2 characters')
        .required('Last name is required'),
    email: Yup.string()
        .email('Invalid email address')
        .required('Email is required'),
    password: Yup.string()
        .min(6, 'Password must be at least 6 characters')
        .required('Password is required'),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref('password')], 'Passwords must match')
        .required('Confirm password is required'),
});

export const RegisterScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [loading, setLoading] = React.useState(false);
    const { theme } = useTheme();

    const handleRegister = async (values: {
        firstName: string;
        lastName: string;
        email: string;
        password: string;
    }) => {
        setLoading(true);
        try {
            await registerUser(values);
            Alert.alert(
                'Success',
                'Registration successful! Please login with your credentials.',
                [{ text: 'OK', onPress: () => navigation.navigate('Login') }]
            );
        } catch (err: any) {
            Alert.alert('Registration Failed', err.message || 'An error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={[styles.container, { backgroundColor: theme.colors.background }]}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.header}>
                    <Text style={[styles.logo, { color: theme.colors.primary }]}>Sportify</Text>
                    <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
                        Create your account
                    </Text>
                </View>

                <Formik
                    initialValues={{
                        firstName: '',
                        lastName: '',
                        email: '',
                        password: '',
                        confirmPassword: '',
                    }}
                    validationSchema={RegisterSchema}
                    onSubmit={handleRegister}
                >
                    {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
                        <View style={[styles.formCard, { backgroundColor: theme.colors.card }]}>
                            {/* First Name Input */}
                            <View style={styles.inputContainer}>
                                <Text style={[styles.label, { color: theme.colors.textSecondary }]}>First Name</Text>
                                <View style={[styles.inputWrapper, { backgroundColor: theme.colors.inputBg, borderColor: touched.firstName && errors.firstName ? theme.colors.error : theme.colors.primary }]}>
                                    <Icon name="account-outline" size={20} color={theme.colors.textLight} style={styles.inputIcon} />
                                    <TextInput
                                        style={[styles.input, { color: theme.colors.text }]}
                                        placeholder="Enter your first name"
                                        placeholderTextColor={theme.colors.textLight}
                                        value={values.firstName}
                                        onChangeText={handleChange('firstName')}
                                        onBlur={handleBlur('firstName')}
                                    />
                                </View>
                                {touched.firstName && errors.firstName && (
                                    <Text style={[styles.errorText, { color: theme.colors.error }]}>{errors.firstName}</Text>
                                )}
                            </View>

                            {/* Last Name Input */}
                            <View style={styles.inputContainer}>
                                <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Last Name</Text>
                                <View style={[styles.inputWrapper, { backgroundColor: theme.colors.inputBg, borderColor: touched.lastName && errors.lastName ? theme.colors.error : theme.colors.primary }]}>
                                    <Icon name="account-outline" size={20} color={theme.colors.textLight} style={styles.inputIcon} />
                                    <TextInput
                                        style={[styles.input, { color: theme.colors.text }]}
                                        placeholder="Enter your last name"
                                        placeholderTextColor={theme.colors.textLight}
                                        value={values.lastName}
                                        onChangeText={handleChange('lastName')}
                                        onBlur={handleBlur('lastName')}
                                    />
                                </View>
                                {touched.lastName && errors.lastName && (
                                    <Text style={[styles.errorText, { color: theme.colors.error }]}>{errors.lastName}</Text>
                                )}
                            </View>

                            {/* Email Input */}
                            <View style={styles.inputContainer}>
                                <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Email</Text>
                                <View style={[styles.inputWrapper, { backgroundColor: theme.colors.inputBg, borderColor: touched.email && errors.email ? theme.colors.error : theme.colors.primary }]}>
                                    <Icon name="email-outline" size={20} color={theme.colors.textLight} style={styles.inputIcon} />
                                    <TextInput
                                        style={[styles.input, { color: theme.colors.text }]}
                                        placeholder="Enter your email"
                                        placeholderTextColor={theme.colors.textLight}
                                        value={values.email}
                                        onChangeText={handleChange('email')}
                                        onBlur={handleBlur('email')}
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                    />
                                </View>
                                {touched.email && errors.email && (
                                    <Text style={styles.errorText}>{errors.email}</Text>
                                )}
                            </View>

                            {/* Password Input */}
                            <View style={styles.inputContainer}>
                                <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Password</Text>
                                <View style={[styles.inputWrapper, { backgroundColor: theme.colors.inputBg, borderColor: touched.password && errors.password ? theme.colors.error : theme.colors.primary }]}>
                                    <Icon name="lock" size={20} color={theme.colors.textLight} style={styles.inputIcon} />
                                    <TextInput
                                        style={[styles.input, { color: theme.colors.text }]}
                                        placeholder="Create a password"
                                        placeholderTextColor={theme.colors.textLight}
                                        value={values.password}
                                        onChangeText={handleChange('password')}
                                        onBlur={handleBlur('password')}
                                        secureTextEntry
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                    />
                                </View>
                                {touched.password && errors.password && (
                                    <Text style={styles.errorText}>{errors.password}</Text>
                                )}
                            </View>

                            {/* Confirm Password Input */}
                            <View style={styles.inputContainer}>
                                <Text style={[styles.label, { color: theme.colors.textSecondary }]}>Confirm Password</Text>
                                <View style={[styles.inputWrapper, { backgroundColor: theme.colors.inputBg, borderColor: touched.confirmPassword && errors.confirmPassword ? theme.colors.error : theme.colors.primary }]}>
                                    <Icon name="lock" size={20} color={theme.colors.textLight} style={styles.inputIcon} />
                                    <TextInput
                                        style={[styles.input, { color: theme.colors.text }]}
                                        placeholder="Confirm your password"
                                        placeholderTextColor={theme.colors.textLight}
                                        value={values.confirmPassword}
                                        onChangeText={handleChange('confirmPassword')}
                                        onBlur={handleBlur('confirmPassword')}
                                        secureTextEntry
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                    />
                                </View>
                                {touched.confirmPassword && errors.confirmPassword && (
                                    <Text style={styles.errorText}>{errors.confirmPassword}</Text>
                                )}
                            </View>

                            {/* Sign Up Button */}
                            <TouchableOpacity
                                style={[styles.signUpButton, { backgroundColor: theme.colors.primary }]}
                                onPress={() => handleSubmit()}
                                disabled={loading}
                            >
                                <Icon name="account-plus" size={20} color="#000000" style={styles.buttonIcon} />
                                <Text style={styles.signUpText}>
                                    {loading ? 'Creating Account...' : 'Sign Up'}
                                </Text>
                            </TouchableOpacity>

                            {/* Sign In Link */}
                            <View style={styles.signInContainer}>
                                <Text style={[styles.signInText, { color: theme.colors.textSecondary }]}>
                                    Already have an account?{' '}
                                </Text>
                                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                                    <Text style={[styles.signInLink, { color: theme.colors.primary }]}>
                                        Sign in
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}
                </Formik>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: scale(24),
    },
    header: {
        alignItems: 'center',
        marginBottom: verticalScale(32),
    },
    logo: {
        fontSize: scaleFont(48),
        fontWeight: '700',
        marginBottom: verticalScale(8),
    },
    subtitle: {
        fontSize: scaleFont(16),
        fontWeight: '400',
    },
    formCard: {
        borderRadius: moderateScale(16),
        padding: scale(24),
    },
    inputContainer: {
        marginBottom: verticalScale(16),
    },
    label: {
        fontSize: scaleFont(14),
        fontWeight: '500',
        marginBottom: verticalScale(8),
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: moderateScale(12),
        borderWidth: 1.5,
        paddingHorizontal: scale(16),
        height: moderateScale(56),
    },
    inputIcon: {
        marginRight: scale(12),
    },
    input: {
        flex: 1,
        fontSize: scaleFont(16),
        fontWeight: '400',
    },
    errorText: {
        color: '#EF4444',
        fontSize: scaleFont(12),
        marginTop: verticalScale(4),
        marginLeft: scale(4),
    },
    signUpButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: moderateScale(12),
        paddingVertical: verticalScale(16),
        marginTop: verticalScale(8),
        marginBottom: verticalScale(16),
    },
    buttonIcon: {
        marginRight: scale(8),
    },
    signUpText: {
        color: '#000000',
        fontSize: scaleFont(16),
        fontWeight: '600',
    },
    signInContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    signInText: {
        fontSize: scaleFont(14),
    },
    signInLink: {
        fontSize: scaleFont(14),
        fontWeight: '600',
    },
});
