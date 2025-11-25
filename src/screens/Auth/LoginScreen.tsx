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
import { useDispatch, useSelector } from 'react-redux';
import { Formik } from 'formik';
import * as Yup from 'yup';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { login } from '../../store/slices/authSlice';
import { AppDispatch, RootState } from '../../store';
import { useTheme } from '../../context/ThemeContext';
import { scale, verticalScale, scaleFont, moderateScale } from '../../utils/responsive';

const LoginSchema = Yup.object().shape({
    username: Yup.string()
        .email('Please enter a valid email')
        .required('Email is required'),
    password: Yup.string()
        .min(6, 'Password must be at least 6 characters')
        .required('Password is required'),
});

export const LoginScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const dispatch = useDispatch<AppDispatch>();
    const { loading } = useSelector((state: RootState) => state.auth);
    const { theme } = useTheme();

    const handleLogin = async (values: { username: string; password: string }) => {
        try {
            await dispatch(login(values)).unwrap();
        } catch (err: any) {
            Alert.alert('Login Failed', err.message || 'Invalid credentials');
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
                        Your Sports Information Hub
                    </Text>
                </View>

                <Formik
                    initialValues={{ username: '', password: '' }}
                    validationSchema={LoginSchema}
                    onSubmit={handleLogin}
                >
                    {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
                        <View style={[styles.formCard, { backgroundColor: theme.colors.card }]}>
                            {/* Email Input */}
                            <View style={styles.inputContainer}>
                                <Text style={[styles.label, { color: theme.colors.textSecondary }]}>
                                    Email
                                </Text>
                                <View
                                    style={[
                                        styles.inputWrapper,
                                        {
                                            backgroundColor: theme.colors.inputBg,
                                            borderColor: touched.username && errors.username
                                                ? theme.colors.error
                                                : theme.colors.primary
                                        }
                                    ]}
                                >
                                    <Icon name="email-outline" size={20} color={theme.colors.textLight} style={styles.inputIcon} />
                                    <TextInput
                                        style={[styles.input, { color: theme.colors.text }]}
                                        placeholder="Enter your email"
                                        placeholderTextColor={theme.colors.textLight}
                                        value={values.username}
                                        onChangeText={handleChange('username')}
                                        onBlur={handleBlur('username')}
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                        keyboardType="email-address"
                                    />
                                </View>
                                {touched.username && errors.username && (
                                    <Text style={styles.errorText}>{errors.username}</Text>
                                )}
                            </View>

                            {/* Password Input */}
                            <View style={styles.inputContainer}>
                                <Text style={[styles.label, { color: theme.colors.textSecondary }]}>
                                    Password
                                </Text>
                                <View
                                    style={[
                                        styles.inputWrapper,
                                        {
                                            backgroundColor: theme.colors.inputBg,
                                            borderColor: touched.password && errors.password
                                                ? theme.colors.error
                                                : theme.colors.primary
                                        }
                                    ]}
                                >
                                    <Icon name="lock-outline" size={20} color={theme.colors.textLight} style={styles.inputIcon} />
                                    <TextInput
                                        style={[styles.input, { color: theme.colors.text }]}
                                        placeholder="Enter your password"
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

                            {/* Sign In Button */}
                            <TouchableOpacity
                                style={[styles.signInButton, { backgroundColor: theme.colors.primary }]}
                                onPress={() => handleSubmit()}
                                disabled={loading}
                            >
                                <Icon name="login" size={20} color="#000000" style={styles.buttonIcon} />
                                <Text style={styles.signInText}>
                                    {loading ? 'Signing In...' : 'Sign In'}
                                </Text>
                            </TouchableOpacity>

                            {/* Sign Up Link */}
                            <View style={styles.signUpContainer}>
                                <Text style={[styles.signUpText, { color: theme.colors.textSecondary }]}>
                                    Don't have an account?{' '}
                                </Text>
                                <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                                    <Text style={[styles.signUpLink, { color: theme.colors.primary }]}>
                                        Sign up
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
        marginBottom: verticalScale(40),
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
        marginBottom: verticalScale(20),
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
    demoContainer: {
        borderRadius: moderateScale(8),
        padding: scale(12),
        marginBottom: verticalScale(20),
    },
    demoText: {
        fontSize: scaleFont(13),
        textAlign: 'center',
    },
    signInButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: moderateScale(12),
        paddingVertical: verticalScale(16),
        marginBottom: verticalScale(16),
    },
    buttonIcon: {
        marginRight: scale(8),
    },
    signInText: {
        color: '#000000',
        fontSize: scaleFont(16),
        fontWeight: '600',
    },
    signUpContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    signUpText: {
        fontSize: scaleFont(14),
    },
    signUpLink: {
        fontSize: scaleFont(14),
        fontWeight: '600',
    },
});
