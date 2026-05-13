import ActivityItem from './ActivityItem';

function ActivityList({ activities, onDelete }) {
    return (
        <ul>
            {activities.map((activity, index) => (
                <ActivityItem
                    key={index}
                    activity={activity}
                    index={index}
                    onDelete={onDelete}
                />
            ))}
        </ul>
    );
}

export default ActivityList;
