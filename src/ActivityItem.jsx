function ActivityItem({ activity, index, onDelete }) {
    return (
        <li>
            <span>{activity}</span>
            <button onClick={() => onDelete(index)} style={{ marginLeft: '10px' }}>
                Hapus
            </button>
        </li>
    );
}

export default ActivityItem;
