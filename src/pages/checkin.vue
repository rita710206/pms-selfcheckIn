<template>
  <v-app-bar app elevation="2" class="bg-white">
    <v-btn icon @click="goBack">
      <v-icon>mdi-arrow-left</v-icon>
    </v-btn>
    <v-app-bar-title>自助報到系統</v-app-bar-title>
  </v-app-bar>

  <v-main class="bg-white">
    <v-container fluid class="pa-6">
      <!-- 頁面標題 -->
      <v-row class="mb-6">
        <v-col cols="12">
          <div class="text-center">
            <!-- <v-img
              src="@/assets/logo.png"
              alt="系統Logo"
              max-width="150"
              class="mx-auto mb-4"
              contain
            ></v-img>-->
            <h2 class="mb-2">選擇您的訂單</h2>
            <p class="text-body-1">請找到您的訂單編號，點擊「我要報到」按鈕</p>
          </div>
        </v-col>
      </v-row>

      <!-- 訂單卡片列表 -->
      <v-row>
        <v-col
          v-for="order in orders"
          :key="order.id"
          cols="12"
          sm="12"
          md="12"
          lg="6"
        >
          <v-card
            class="order-card bg-white"
            :class="{ 'order-checked-in': order.checkedIn }"
            elevation="4"
            hover
            rounded="lg"
          >
            <!-- 卡片標題 -->
            <v-card-title class="text-center py-4 mb-4 line_b">
              <div class="order-number">
                <!-- <v-icon
                  :icon="
                    order.checkedIn ? 'mdi-check-circle' : 'mdi-clipboard-list'
                  "
                  size="28"
                  class="mr-4"
                ></v-icon>-->
                <!--<span
                  class="material-symbols-outlined mr-3 icon"
                  :class="{ 'text-success': order.checkedIn }"
                >
                  {{ order.checkedIn ? "Check_Circle" : "Receipt_Long" }}
                </span>-->
                <span
                  class="material-symbols-outlined mr-3 icon"
                  :class="{ '': order.checkedIn }"
                >
                  {{ order.checkedIn ? "Check_Circle" : "Receipt_Long" }}
                </span>

                <div class="text-h6 mr-2">訂單編號</div>
                <div class="text-h4 font-weight-bold">
                  {{ order.orderNumber }}
                </div>
                <div
                  v-if="order.unpaidBalance && order.unpaidBalance > 0"
                  class="text-h6 flex-r text-blue"
                >
                  餘額未付
                </div>
              </div>
            </v-card-title>

            <!-- 訂單資訊 -->
            <v-card-text class="d-flex align-center justify-space-between">
              <div class="text-h6">
                <div
                  v-for="(room, index) in order.rooms"
                  :key="index"
                  class="mb-1"
                >
                  <span class="roomTypeName mr-2">{{ room.roomType }}</span
                  ><span class="number mr-2">{{ room.count }}</span
                  >間
                </div>
              </div>
              <v-chip
                v-if="order.status !== '已報到'"
                :color="getStatusColor(order.status)"
                variant="elevated"
                class="Label"
              >
                {{ order.status }}
              </v-chip>
            </v-card-text>

            <!-- 報到按鈕 -->
            <v-card-actions class="justify-center pb-4">
              <!-- 時間已到，可以報到 -->
              <v-btn
                v-if="order.canCheckin"
                color="primary"
                size="x-large"
                class="w-100 bg-primary"
                variant="elevated"
                @click="handleCheckinClick(order)"
              >
                <!--<v-icon icon="mdi-account-check" start></v-icon>-->
                <span class="text-h5 font-weight-bold">我要報到</span>
              </v-btn>

              <!-- 時間未到，不可報到 -->
              <v-btn
                v-else
                color="grey"
                size="x-large"
                class="w-100"
                variant="elevated"
                disabled
              >
                <!--<v-icon icon="mdi-clock-alert" start></v-icon>-->
                <span class="text-h5 font-weight-bold">不可報到</span>
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>

      <!-- 如果沒有訂單 -->
      <v-row v-if="orders.length === 0" class="mt-8">
        <v-col cols="12">
          <v-card class="text-center pa-8" variant="outlined">
            <v-icon
              icon="mdi-calendar-blank"
              size="64"
              color="grey"
              class="mb-4"
            ></v-icon>
            <h3 class="text-h6 mb-2">目前沒有可報到的訂單</h3>
            <p class="text-body-2 text-medium-emphasis">
              請確認您的預約時間或聯繫客服人員
            </p>
          </v-card>
        </v-col>
      </v-row>
    </v-container>

    <!-- 房間維修對話框 -->
    <v-dialog v-model="maintenanceDialog" max-width="500" persistent>
      <v-card class="text-center pa-6">
        <div class="icon-container">
          <v-icon
            icon="mdi-tools"
            size="80"
            color="warning"
            class="mb-4"
          ></v-icon>
        </div>
        <h2 class="text-h5 text-warning mb-4">房間維修中</h2>
        <p class="text-body-1 mb-4">
          很抱歉，您的房間目前正在維修中<br />
          暫時無法入住<br />
          <strong>請洽櫃台處理</strong>
        </p>
        <v-btn
          color="warning"
          variant="elevated"
          size="large"
          @click="closeMaintenance"
        >
          我知道了
        </v-btn>
      </v-card>
    </v-dialog>

    <!-- 報到成功對話框 -->
    <v-dialog v-model="successDialog" max-width="500" persistent>
      <v-card class="text-center pa-6">
        <div class="icon-container">
          <v-icon
            icon="mdi-check-circle"
            size="80"
            color="success"
            class="mb-4"
          ></v-icon>
        </div>
        <h2 class="text-h5 text-success mb-4">報到成功！</h2>
        <p class="text-body-1 mb-4">
          訂單編號 <strong>{{ selectedOrder?.orderNumber }}</strong
          ><br />
          報到時間：{{ checkinTime }}
        </p>
        <v-btn
          color="success"
          variant="elevated"
          size="large"
          @click="closeSuccessDialog"
        >
          確定
        </v-btn>
      </v-card>
    </v-dialog>

    <!-- 錯誤訊息 -->
    <v-snackbar
      v-model="errorSnackbar"
      color="error"
      timeout="5000"
      location="top"
    >
      <div class="icon-container">
        <v-icon icon="mdi-alert-circle" class="mr-2"></v-icon>
      </div>
      {{ errorMessage }}
    </v-snackbar>
  </v-main>
</template>

<script setup>
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

// 響應式資料
const successDialog = ref(false);
const maintenanceDialog = ref(false);
const errorSnackbar = ref(false);
const errorMessage = ref("");
const checkinTime = ref("");
const selectedOrder = ref(null);

// 模擬訂單資料
const orders = reactive([
  {
    id: 1,
    orderNumber: "A001",
    appointmentTime: "10:00 - 11:00",
    status: "可報到",
    checkedIn: false,
    canCheckin: true,
    loading: false,
    unpaidBalance: 1500, // 未付餘額
    rooms: [
      { roomType: "波西塔諾海景豪華雙人房", count: 1 },
      { roomType: "波西塔諾海景標準單人房", count: 2 },
    ],
  },
  {
    id: 2,
    orderNumber: "A002",
    appointmentTime: "11:00 - 12:00",
    status: "可報到",
    checkedIn: false,
    canCheckin: true,
    loading: false,
    unpaidBalance: 0, // 無未付餘額
    rooms: [{ roomType: "波西塔諾海景精緻套房", count: 1 }],
  },
  {
    id: 3,
    orderNumber: "A003",
    appointmentTime: "11:00 - 12:00",
    status: "可報到",
    checkedIn: false,
    canCheckin: true,
    loading: false,
    unpaidBalance: 2800, // 未付餘額
    rooms: [{ roomType: "波西塔諾海景商務套房", count: 2 }],
  },
  {
    id: 4,
    orderNumber: "B001",
    appointmentTime: "15:00 - 16:00",
    status: "時間未到",
    checkedIn: false,
    canCheckin: false,
    loading: false,
    unpaidBalance: 0, // 無未付餘額
    rooms: [{ roomType: "波西塔諾海景標準雙人房", count: 1 }],
  },
  {
    id: 5,
    orderNumber: "B002",
    appointmentTime: "16:00 - 17:00",
    status: "時間未到",
    checkedIn: false,
    canCheckin: false,
    loading: false,
    unpaidBalance: 950, // 未付餘額
    rooms: [
      { roomType: "波西塔諾海景豪華套房", count: 1 },
      { roomType: "標準雙人房", count: 1 },
    ],
  },
  {
    id: 6,
    orderNumber: "C001",
    appointmentTime: "09:00 - 10:00",
    status: "時間未到",
    checkedIn: false,
    canCheckin: false,
    loading: false,
    unpaidBalance: 0, // 無未付餘額
    rooms: [{ roomType: "經濟型客房", count: 3 }],
  },
]);

// 返回上一頁
const goBack = () => {
  router.push("/");
};

// 處理報到按鈕點擊
const handleCheckinClick = (order) => {
  // 如果是第三筆訂單（id: 3），顯示維修 modal
  if (order.id === 3) {
    maintenanceDialog.value = true;
    return;
  }

  // 其他訂單正常跳轉到詳細頁面
  goToDetailPage(order);
};

// 跳轉到詳細頁面
const goToDetailPage = (order) => {
  // 儲存選中的訂單資訊，包含餘額資訊
  const orderWithBalance = {
    ...order,
    hasUnpaidBalance: order.unpaidBalance && order.unpaidBalance > 0,
  };
  localStorage.setItem("selectedOrder", JSON.stringify(orderWithBalance));

  // 跳轉到詳細頁面
  router.push("/detail");
};

// 關閉維修對話框
const closeMaintenance = () => {
  maintenanceDialog.value = false;
};

// 獲取狀態顏色
const getStatusColor = (status) => {
  switch (status) {
    case "可報到":
      return "warning";
    /*case "已報到":
      return "grey";*/
    case "時間未到":
      return "success";
    /*case "過期":
      return "error";
    default:
      return "grey";*/
  }
};

// 訂單報到功能
const checkinOrder = async (order) => {
  order.loading = true;
  selectedOrder.value = order;

  try {
    // 模擬 API 呼叫
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // 更新訂單狀態
    order.checkedIn = true;
    order.canCheckin = false;
    order.status = "已報到";

    // 設定報到時間
    checkinTime.value = new Date().toLocaleString("zh-TW");

    // 顯示成功對話框
    successDialog.value = true;

    console.log("報到成功:", order);
  } catch (error) {
    console.error("報到錯誤:", error);
    errorMessage.value = "報到失敗，請稍後再試";
    errorSnackbar.value = true;
  } finally {
    order.loading = false;
  }
};

// 關閉成功對話框
const closeSuccessDialog = () => {
  successDialog.value = false;
  selectedOrder.value = null;
};

// 初始化 - 檢查是否有從首頁帶來的帳號資訊
const initializeOrders = () => {
  const tempUsername = localStorage.getItem("tempUsername");
  if (tempUsername) {
    // 可以根據帳號篩選相關訂單
    console.log("帳號資訊:", tempUsername);
    // 使用完後清除
    localStorage.removeItem("tempUsername");
  }
};

// 頁面載入時初始化
initializeOrders();
</script>

<style scoped>
.order-card {
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
}

.order-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.order-checked-in {
  opacity: 0.8;
}

.order-number {
  width: 100%;
}

.v-card {
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.v-btn {
  text-transform: none;
  font-weight: 500;
}

.fill-height {
  min-height: calc(100vh - 64px);
}
</style>
