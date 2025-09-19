// Home screen: fetch events, paginate, filter by date; Android-friendly list config
import { View, StyleSheet, FlatList, Image, TouchableOpacity, Text, RefreshControl } from 'react-native'
import React, { useEffect, useLayoutEffect, useState } from 'react'
import { useEvents } from '../../../context/EventContext';
import { getEventsApi } from '../../../api/events';
import EventCard from '../components/EventCard';
import { ProfileProps } from '../../../navigator/navigation';
import { Assets } from '../../../assets/assets';
import DatePicker from 'react-native-date-picker';
import moment from 'moment';
import { EventModel } from '../models/EventsModel';
import { width } from '../../../utils/dimensions';
import Loader from '../../../components/Loader';
const PAGE_SIZE = 20;

export default function Home({ navigation }: ProfileProps) {
    // Controls filter modal, pagination, and list data
    const { setEvents, events } = useEvents();
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [date, setDate] = useState(new Date());
    const [refreshing, setRefreshing] = useState(false);
    const [filteredEvents, setFilteredEvents] = useState<EventModel[]>(events);
    const [open, setOpen] = useState(false);
    const nowDate = new Date();
    const displayedEvents = filteredEvents.slice(0, page * PAGE_SIZE);

    useLayoutEffect(() => {
        // Adds filter button to header
        navigation.setOptions({
            headerRight: () => (
                <TouchableOpacity onPress={() => setOpen(true)} style={{ marginRight: 12 }}>
                    <Image
                        source={Assets.filter}
                        style={{ width: 22, height: 22, resizeMode: "contain" }}
                    />
                </TouchableOpacity>
            ),
        });
    }, [navigation]);

    useEffect(() => {
        // Loads events and updates state; supports pull-to-refresh
        const fetchEvents = async () => {
            const data = await getEventsApi();

            const eventsCopy = [...data];

            setEvents(eventsCopy);
            setLoading(false);
            setRefreshing(false);
            setFilteredEvents(eventsCopy);
        };
        fetchEvents();
    }, [refreshing]);

    const loadMore = () => {
        // Pagination: load next page when list end is reached
        if (displayedEvents.length < events.length) {
            setPage((prev) => prev + 1);
        }
    };

    const filterByDate = (selectedDate: Date) => {
        // Filters events by exact YYYY-MM-DD match
        const selected = moment(selectedDate).format("YYYY-MM-DD"); // local time is fine
        const filtered = events.filter((event) => event.date === selected);
        setFilteredEvents(filtered); // only update filteredEvents, not original events
    }


    return (
        <View style={style.main}>
            <FlatList
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => setRefreshing(true)} />}
                data={displayedEvents}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => <EventCard item={item} />}
                onEndReached={loadMore}
                onEndReachedThreshold={0.5}
                initialNumToRender={10}
                maxToRenderPerBatch={10}
                windowSize={5}
                keyboardShouldPersistTaps="handled"
                ListEmptyComponent={() => (
                    <View style={style.noDataView}>
                        <Text style={style.noData}>No events found</Text>
                    </View>
                )}
            />
            <DatePicker
                modal
                open={open}
                date={date}
                mode="date" // "time" | "datetime"
                minimumDate={new Date()}
                maximumDate={new Date(nowDate.getFullYear(), nowDate.getMonth() + 6, nowDate.getDate())}
                onConfirm={(selectedDate) => {
                    setOpen(false);
                    setDate(selectedDate);
                    filterByDate(selectedDate);
                }}
                onCancel={() => {
                    setOpen(false);
                }}
            />
            <Loader visible={loading} />
        </View>
    )
}

const style = StyleSheet.create({
    main: {
        flex: 1,
    },
    noDataView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    noData: {
        fontSize: width * 0.05,
    },
    card: {
        padding: 12,
        marginVertical: 6,
        marginHorizontal: 10,
        backgroundColor: "#f9f9f9",
        borderRadius: 8,
        elevation: 2,
    },
    title: {
        fontWeight: "bold",
        fontSize: 16,
        marginBottom: 4,
    },
});