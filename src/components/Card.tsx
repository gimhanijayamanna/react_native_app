import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    ImageSourcePropType,
} from 'react-native';
import { theme } from '../theme/theme';

interface CardProps {
    title: string;
    subtitle?: string;
    imageUrl?: string;
    onPress: () => void;
}

export const Card: React.FC<CardProps> = ({ title, subtitle, imageUrl, onPress }) => {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
            {imageUrl && (
                <Image
                    source={{ uri: imageUrl }}
                    style={styles.image}
                    resizeMode="cover"
                />
            )}
            {!imageUrl && (
                <View style={styles.placeholderImage}>
                    <Text style={styles.placeholderText}>🏆</Text>
                </View>
            )}
            <View style={styles.content}>
                <Text style={styles.title} numberOfLines={1}>
                    {title}
                </Text>
                {subtitle && (
                    <Text style={styles.subtitle} numberOfLines={1}>
                        {subtitle}
                    </Text>
                )}
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: theme.colors.white,
        borderRadius: theme.borderRadius.lg,
        marginBottom: theme.spacing.md,
        overflow: 'hidden',
        ...theme.shadows.md,
    },
    image: {
        width: '100%',
        height: 180,
        backgroundColor: theme.colors.lightGrey,
    },
    placeholderImage: {
        width: '100%',
        height: 180,
        backgroundColor: theme.colors.lightGrey,
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderText: {
        fontSize: 48,
    },
    content: {
        padding: theme.spacing.md,
    },
    title: {
        ...theme.typography.h3,
        color: theme.colors.text,
        marginBottom: theme.spacing.xs,
    },
    subtitle: {
        ...theme.typography.bodySmall,
        color: theme.colors.textSecondary,
    },
});
