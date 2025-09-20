import { authReducer } from "./(auth)/_services/auth.service";
import { notificationReducer } from "./(notification)/_services/notification.service";

export default {
   redux: {
      reducers: {
         auth: authReducer,
         notification: notificationReducer,
      },
      middlewares: [],
   },
};
