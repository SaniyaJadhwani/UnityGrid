import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useWebSocket } from './useWebSocket';
import { addIssueRealtime, removeIssueRealtime, addAnnouncement } from '@/store/slices/issuesSlice';

export const useWebSocketRealtime = (url: string) => {
  const dispatch = useDispatch();
  const { isConnected, lastMessage } = useWebSocket(url);

  useEffect(() => {
    if (lastMessage) {
      switch (lastMessage.type) {
        case 'new_issue':
          dispatch(addIssueRealtime(lastMessage.data));
          break;
        case 'delete_issue':
          dispatch(removeIssueRealtime(lastMessage.data.id));
          break;
        case 'announcement':
          dispatch(addAnnouncement({
            id: Date.now().toString(),
            message: lastMessage.data.message,
            timestamp: lastMessage.data.timestamp,
            admin: lastMessage.data.admin,
          }));
          break;
        default:
          break;
      }
    }
  }, [lastMessage, dispatch]);

  return { isConnected };
};
