import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity, Switch } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { logout } from '../../store/slices/authSlice';
import { clearFavourites } from '../../store/slices/favouriteSlice';
import { AppDispatch, RootState } from '../../store';
import { useTheme } from '../../context/ThemeContext';
import { scale, verticalScale, scaleFont, moderateScale } from '../../utils/responsive';

export const ProfileScreen: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { user } = useSelector((state: RootState) => state.auth);
    const favourites = useSelector((state: RootState) => state.favourites.items);
    const { theme, isDark, toggleTheme } = useTheme();

    const handleLogout = () => {
        Alert.alert('Logout', 'Are you sure you want to logout?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Logout',
                style: 'destructive',
                onPress: () => {
                    dispatch(logout());
                },
            },
        ]);
    };

    const handleClearFavourites = () => {
        if (favourites.length === 0) {
            Alert.alert('Info', 'No favourites to clear');
            return;
        }

        Alert.alert('Clear Favourites', 'Are you sure you want to clear all favourites?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Clear',
                style: 'destructive',
                onPress: () => {
                    dispatch(clearFavourites());
                    Alert.alert('Success', 'All favourites cleared');
                },
            },
        ]);
    };

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>


            <View style={styles.header}>
                <Text style={[styles.headerTitle, { color: theme.colors.text }]}>Profile</Text>
                <Text style={[styles.headerSubtitle, { color: theme.colors.textSecondary }]}>
                    Manage your account
                </Text>
            </View>

            {/* User Card */}
            <View style={[styles.userCard, { backgroundColor: theme.colors.card }]}>
                <View style={[styles.avatar, { backgroundColor: theme.colors.primary }]}>
                    <Icon name="account" size={40} color="#000000" />
                </View>
                <Text style={[styles.name, { color: theme.colors.text }]}>
                    {user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : user?.username || 'User'}
                </Text>
                <Text style={[styles.email, { color: theme.colors.textSecondary }]}>
                    ID: {user?.id || '000000'}
                </Text>
            </View>

            {/* Stats */}
            <View style={styles.statsContainer}>
                <View style={[styles.statCard, { backgroundColor: theme.colors.card }]}>
                    <Icon name="heart" size={24} color={theme.colors.primary} />
                    <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                        Favourites
                    </Text>
                    <Text style={[styles.statValue, { color: theme.colors.text }]}>
                        {favourites.length}
                    </Text>
                </View>
                <View style={[styles.statCard, { backgroundColor: theme.colors.card }]}>
                    <Icon name="shield-check" size={24} color={theme.colors.primary} />
                    <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                        Status
                    </Text>
                    <Text style={[styles.statValue, { color: theme.colors.text }]}>
                        Active
                    </Text>
                </View>
            </View>

            {/* Account Information */}
            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                    Account Information
                </Text>

                <View style={[styles.infoCard, { backgroundColor: theme.colors.card }]}>
                    <View style={styles.infoRow}>
                        <Icon name="account-outline" size={20} color={theme.colors.textLight} />
                        <View style={styles.infoContent}>
                            <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>
                                Username
                            </Text>
                            <Text style={[styles.infoValue, { color: theme.colors.text }]}>
                                {user?.username || (user?.firstName ? user.firstName.toLowerCase() : 'Not set')}
                            </Text>
                        </View>
                    </View>
                </View>

                <View style={[styles.infoCard, { backgroundColor: theme.colors.card }]}>
                    <View style={styles.infoRow}>
                        <Icon name="email-outline" size={20} color={theme.colors.textLight} />
                        <View style={styles.infoContent}>
                            <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>
                                Email
                            </Text>
                            <Text style={[styles.infoValue, { color: theme.colors.text }]}>
                                {user?.email || 'Not provided'}
                            </Text>
                        </View>
                    </View>
                </View>
            </View>

            {/* Settings */}
            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                    Settings
                </Text>

                <TouchableOpacity
                    style={[styles.settingCard, { backgroundColor: theme.colors.card }]}
                    onPress={toggleTheme}
                >
                    <View style={styles.settingLeft}>
                        <Icon name="weather-night" size={20} color={theme.colors.text} />
                        <Text style={[styles.settingText, { color: theme.colors.text }]}>
                            Dark Mode
                        </Text>
                    </View>
                    <Switch
                        value={isDark}
                        onValueChange={toggleTheme}
                        trackColor={{ false: '#767577', true: theme.colors.primary }}
                        thumbColor="#FFFFFF"
                    />
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.settingCard, { backgroundColor: theme.colors.card }]}
                    onPress={handleClearFavourites}
                >
                    <View style={styles.settingLeft}>
                        <Icon name="delete-outline" size={20} color={theme.colors.error} />
                        <Text style={[styles.settingText, { color: theme.colors.text }]}>
                            Clear All Favourites
                        </Text>
                    </View>
                    <Icon name="chevron-right" size={20} color={theme.colors.textLight} />
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.settingCard, { backgroundColor: theme.colors.card }]}
                    onPress={handleLogout}
                >
                    <View style={styles.settingLeft}>
                        <Icon name="logout" size={20} color={theme.colors.error} />
                        <Text style={[styles.settingText, { color: theme.colors.error }]}>
                            Sign Out
                        </Text>
                    </View>
                    <Icon name="chevron-right" size={20} color={theme.colors.textLight} />
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    topSection: {
        alignItems: 'flex-end',
        padding: scale(24),
        paddingBottom: 0,
    },
    logo: {
        fontSize: scaleFont(20),
        fontWeight: '700',
    },
    header: {
        alignItems: 'center',
        paddingHorizontal: scale(24),
        paddingTop: verticalScale(60),
        paddingBottom: verticalScale(8),
    },
    headerTitle: {
        fontSize: scaleFont(28),
        fontWeight: '700',
        marginBottom: verticalScale(4),
    },
    headerSubtitle: {
        fontSize: scaleFont(14),
        fontWeight: '400',
    },
    userCard: {
        alignItems: 'center',
        marginHorizontal: scale(24),
        marginBottom: verticalScale(16),
        padding: scale(24),
        borderRadius: moderateScale(16),
    },
    avatar: {
        width: moderateScale(80),
        height: moderateScale(80),
        borderRadius: moderateScale(40),
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: verticalScale(16),
    },
    name: {
        fontSize: scaleFont(20),
        fontWeight: '600',
        marginBottom: verticalScale(4),
    },
    email: {
        fontSize: scaleFont(14),
        fontWeight: '400',
    },
    statsContainer: {
        flexDirection: 'row',
        paddingHorizontal: scale(24),
        marginBottom: verticalScale(24),
        gap: scale(12),
    },
    statCard: {
        flex: 1,
        padding: scale(20),
        borderRadius: moderateScale(16),
        alignItems: 'center',
    },
    statLabel: {
        fontSize: scaleFont(13),
        fontWeight: '500',
        marginTop: verticalScale(8),
        marginBottom: verticalScale(4),
    },
    statValue: {
        fontSize: scaleFont(18),
        fontWeight: '700',
    },
    section: {
        paddingHorizontal: scale(24),
        marginBottom: verticalScale(24),
    },
    sectionTitle: {
        fontSize: scaleFont(18),
        fontWeight: '700',
        marginBottom: verticalScale(12),
    },
    infoCard: {
        borderRadius: moderateScale(12),
        padding: scale(16),
        marginBottom: verticalScale(12),
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    infoContent: {
        marginLeft: scale(16),
        flex: 1,
    },
    infoLabel: {
        fontSize: scaleFont(13),
        fontWeight: '500',
        marginBottom: verticalScale(2),
    },
    infoValue: {
        fontSize: scaleFont(16),
        fontWeight: '400',
    },
    settingCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: scale(16),
        borderRadius: moderateScale(12),
        marginBottom: verticalScale(12),
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    settingText: {
        fontSize: scaleFont(16),
        fontWeight: '500',
        marginLeft: scale(16),
    },
});
