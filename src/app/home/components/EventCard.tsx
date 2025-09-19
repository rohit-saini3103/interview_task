// Small presentational card for a single event item
import React, { memo } from "react";
import { View, Text, StyleSheet } from "react-native";
import { EventModel } from "../models/EventsModel";
import { Colors } from "../../../utils/colors";

interface EventCardProps {
    item: EventModel;
}

const EventCard = memo(({ item }: EventCardProps) => {
    return (
        <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text>{item.description}</Text>
            <Text>{item.date}</Text>
        </View>
    );
});

export default EventCard;

const styles = StyleSheet.create({
    card: {
        padding: 12,
        marginVertical: 6,
        marginHorizontal: 10,
        backgroundColor: Colors.white,
        borderRadius: 8,
    },
    title: {
        fontWeight: "bold",
        fontSize: 16,
        marginBottom: 4,
    },
});
