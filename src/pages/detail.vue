<template>
  <v-app-bar app elevation="2" class="bg-white">
    <v-btn icon @click="goBack">
      <v-icon>mdi-arrow-left</v-icon>
    </v-btn>
    <v-app-bar-title>訂單詳細資訊</v-app-bar-title>
  </v-app-bar>

  <v-main class="bg-white">
    <v-container class="pa-6" fluid>
      <v-row justify="center">
        <v-col cols="12" md="12">
          <!-- 第一卡片區塊：訂單編號 -->
          <v-card class="mb-4 bg-white" elevation="4">
            <v-card-title class="py-4">
              <v-row align="center" no-gutters>
                <v-col cols="auto">
                  <!-- <v-icon
                    icon="mdi-clipboard-list"
                    size="36"
                    class="mr-4"
                  ></v-icon>-->
                  <span class="material-symbols-outlined mr-3 icon"
                    >Receipt_Long</span
                  >
                </v-col>
                <v-col class="d-flex align-center">
                  <div class="text-h6 mb-1 mr-2">訂單編號</div>
                  <div class="text-h4 font-weight-bold">
                    {{ orderInfo.orderNumber || "ORD20250926001" }}
                  </div>
                  <div
                    v-if="hasUnpaidBalance"
                    class="text-h6 flex-r text-blue ml-4"
                  >
                    餘額未付
                  </div>
                </v-col>
              </v-row>
            </v-card-title>
            <!--<v-card-text
              class="pa-4 text-center d-flex align-center justify-space-between"
            >
              <div class="text-h6">
                <v-icon icon="mdi-clock-outline" class="mr-4"></v-icon>
                預約時間：{{ orderInfo.appointmentTime || "2025/09/26 14:30" }}
              </div>
              <v-chip color="warning" variant="elevated" class="Label">
                {{ orderInfo.status || "待報到" }}
              </v-chip>
            </v-card-text>-->
          </v-card>

          <!-- 第二卡片區塊：訂單列表 -->
          <v-card class="mb-4 order-list" elevation="4">
            <v-card-text class="pa-4">
              <v-list class="pt-0 pb-0">
                <template v-for="(item, index) in orderItems" :key="index">
                  <v-list-item class="py-3">
                    <!--<template v-slot:prepend>
                      <v-avatar color="primary" size="40">
                        <v-icon icon="mdi-bed" color="white" size="20"></v-icon>
                      </v-avatar>
                    </template>-->

                    <div class="w-100">
                      <v-list-item-title class="roomTypeName mb-3">
                        {{ item.roomTypeName }}
                      </v-list-item-title>

                      <v-list-item-subtitle class="mb-0">
                        <div class="floorAndRoom mb-3">
                          <!--<v-icon
                            icon="mdi-map-marker"
                            size="16"
                            class="mr-2"
                          ></v-icon>
                         樓層房號：-->{{ item.floorAndRoom }}
                        </div>
                        <div class="text-body-1 mb-2">
                          <v-icon
                            icon="mdi-calendar"
                            size="16"
                            class="mr-2"
                          ></v-icon>
                          住房日期：{{ item.checkInDate }}
                        </div>
                        <div class="text-body-1 mb-2">
                          <v-icon
                            icon="mdi-star"
                            size="16"
                            class="mr-2"
                          ></v-icon>
                          住房專案：{{ item.roomPlan }}
                        </div>
                        <div class="text-body-1">
                          <v-icon
                            icon="mdi-clock"
                            size="16"
                            class="mr-2"
                          ></v-icon>
                          可入住時間：{{ item.checkInTime }}
                        </div>
                      </v-list-item-subtitle>
                    </div>
                  </v-list-item>
                  <v-divider v-if="index < orderItems.length - 1"></v-divider>
                </template>
              </v-list>
            </v-card-text>
          </v-card>

          <!-- 第三卡片區塊：價格明細 (只有當有未付餘額時才顯示) -->
          <v-card v-if="hasUnpaidBalance" class="mb-6" elevation="4">
            <v-card-text class="pa-4">
              <v-list dense class="pa-0">
                <v-list-item class="pa-0">
                  <v-list-item-title>應付</v-list-item-title>
                  <template v-slot:append>
                    <span class="text-h6"
                      >${{ subtotal.toLocaleString() }}</span
                    >
                  </template>
                </v-list-item>

                <v-list-item class="pa-0">
                  <v-list-item-title>已付</v-list-item-title>
                  <template v-slot:append>
                    <span class="text-h6"
                      >${{ shippingFee.toLocaleString() }}</span
                    >
                  </template>
                </v-list-item>

                <v-list-item class="pa-0" v-if="discount > 0">
                  <v-list-item-title>總計</v-list-item-title>
                  <template v-slot:append>
                    <span class="text-h6 text-primary"
                      >-${{ discount.toLocaleString() }}</span
                    >
                  </template>
                </v-list-item>

                <v-divider class="my-2"></v-divider>

                <v-list-item class="pa-0">
                  <v-list-item-title class="text-h5 font-weight-bold">
                    未付
                  </v-list-item-title>
                  <template v-slot:append>
                    <span class="text-h4 font-weight-bold text-primary">
                      ${{ totalAmount.toLocaleString() }}
                    </span>
                  </template>
                </v-list-item>
              </v-list>
            </v-card-text>
          </v-card>

          <!-- 我要報到/我要付款按鈕 -->
          <div class="fixeddown">
            <v-btn
              :loading="submitting"
              :color="hasUnpaidBalance ? 'warning' : 'primary'"
              size="x-large"
              variant="elevated"
              block
              :class="hasUnpaidBalance ? 'py-4 bg-warning' : 'py-4 bg-primary'"
              @click="
                () => {
                  console.log(
                    '按鈕被點擊, hasUnpaidBalance:',
                    hasUnpaidBalance
                  );
                  hasUnpaidBalance ? handlePayment() : confirmCheckin();
                }
              "
            >
              <!--<v-icon icon="mdi-check-circle" start size="large"></v-icon><span class="text-h5 font-weight-bold">-->
              <span class="text-h5">
                {{ hasUnpaidBalance ? "我要付款" : "我要報到" }}
              </span>
            </v-btn>
          </div>
        </v-col>
      </v-row>
    </v-container>

    <!-- 付款成功對話框 -->
    <v-dialog v-model="paymentSuccessDialog" max-width="500" persistent>
      <v-card class="text-center pa-6">
        <div class="icon-container">
          <v-icon
            icon="mdi-check-circle"
            size="80"
            color="warning "
            class="mb-4"
          ></v-icon>
        </div>
        <h2 class="text-h5 text-warning mb-4">付款成功！</h2>
        <p class="text-body-1 mb-4">
          感謝您完成付款<br />
          訂單編號：<strong>{{ orderInfo.orderNumber }}</strong
          ><br />
          付款時間：{{ paymentTime }}
        </p>
        <v-btn
          color="warning "
          variant="elevated"
          size="large"
          @click="goToRegistration"
        >
          我要報到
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
            color="warning "
            class="mb-4"
          ></v-icon>
        </div>
        <h2 class="text-h5 text-warning mb-4">報到成功！</h2>
        <p class="text-body-1 mb-4">
          感謝您的報到<br />
          訂單編號：<strong>{{ orderInfo.orderNumber }}</strong
          ><br />
          報到時間：{{ checkinTime }}
        </p>
        <v-btn
          color="warning "
          variant="elevated"
          size="large"
          @click="goBackToList"
        >
          返回訂單列表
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
      <v-icon icon="mdi-alert-circle" class="mr-2"></v-icon>
      {{ errorMessage }}
    </v-snackbar>
  </v-main>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

// 響應式資料
const submitting = ref(false);
const successDialog = ref(false);
const paymentSuccessDialog = ref(false);
const errorSnackbar = ref(false);
const errorMessage = ref("");
const checkinTime = ref("");
const paymentTime = ref("");
const hasUnpaidBalance = ref(true); // 控制是否顯示價格明細區塊

// 訂單資訊
const orderInfo = reactive({
  orderNumber: "ORD20250926001",
  appointmentTime: "2025/09/26 14:30",
  status: "待報到",
  canCheckin: true,
});

// 訂單項目列表
const orderItems = ref([
  {
    roomTypeName: "波西塔諾海景蜜月雙人套房",
    floorAndRoom: "8F-801",
    checkInDate: "2025/09/26 - 2025/09/28",
    roomPlan: "早餐專案",
    checkInTime: "15:00",
  },
  {
    roomTypeName: "波西塔諾海景豪華雙人套房",
    floorAndRoom: "6F-605",
    checkInDate: "2025/09/26 - 2025/09/27",
    roomPlan: "商務專案",
    checkInTime: "15:00",
  },
  {
    roomTypeName: "波西塔諾海景豪華親子套房",
    floorAndRoom: "12F-1205",
    checkInDate: "2025/09/27 - 2025/09/29",
    roomPlan: "會議專案",
    checkInTime: "14:00",
  },
  {
    roomTypeName: "波西塔諾海景豪華家庭房",
    floorAndRoom: "5F-520",
    checkInDate: "2025/09/26 - 2025/09/30",
    roomPlan: "家庭假期專案",
    checkInTime: "16:00",
  },
]);

// 價格計算（住宿費用）
const subtotal = computed(() => {
  // 假設每個房型都有基礎價格
  return 4500; // 房費小計
});

const shippingFee = ref(120);
const discount = ref(200);

const totalAmount = computed(() => {
  return subtotal.value + shippingFee.value - discount.value;
});

// 返回上一頁
const goBack = () => {
  router.push("/checkin");
};

// 處理付款
const handlePayment = async () => {
  console.log("handlePayment 被調用");
  console.log("hasUnpaidBalance:", hasUnpaidBalance.value);
  console.log("paymentSuccessDialog 初始值:", paymentSuccessDialog.value);

  submitting.value = true;

  try {
    // 模擬付款 API 呼叫
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // 付款成功後更新狀態
    hasUnpaidBalance.value = false;

    // 設定付款時間
    paymentTime.value = new Date().toLocaleString("zh-TW");

    // 顯示付款成功對話框
    paymentSuccessDialog.value = true;
    console.log(
      "paymentSuccessDialog 設定為 true:",
      paymentSuccessDialog.value
    );

    console.log("付款成功");
  } catch (error) {
    console.error("付款錯誤:", error);
    errorMessage.value = "付款失敗，請稍後再試";
    errorSnackbar.value = true;
  } finally {
    submitting.value = false;
  }
};

// 從付款成功對話框跳轉到住房登記頁
const goToRegistration = () => {
  // 儲存當前訂單資訊到 localStorage，供住房登記頁使用
  localStorage.setItem(
    "orderInfoForRegistration",
    JSON.stringify({
      orderInfo,
      orderItems: orderItems.value,
    })
  );

  // 關閉付款成功對話框
  paymentSuccessDialog.value = false;

  // 跳轉到住房登記頁面
  router.push("/registration");
};

// 確認報到 - 跳轉到住房登記頁
const confirmCheckin = async () => {
  // 儲存當前訂單資訊到 localStorage，供住房登記頁使用
  localStorage.setItem(
    "orderInfoForRegistration",
    JSON.stringify({
      orderInfo,
      orderItems: orderItems.value,
    })
  );

  // 跳轉到住房登記頁面
  router.push("/registration");
};

// 返回訂單列表
const goBackToList = () => {
  successDialog.value = false;
  router.push("/checkin");
};

// 初始化頁面資料
const initializeData = () => {
  try {
    // 從 localStorage 獲取選中的訂單資訊
    const selectedOrderData = localStorage.getItem("selectedOrder");

    if (selectedOrderData) {
      const selectedOrder = JSON.parse(selectedOrderData);

      // 更新訂單基本資訊
      Object.assign(orderInfo, selectedOrder);

      // 設定是否有未付餘額
      hasUnpaidBalance.value = selectedOrder.hasUnpaidBalance || false;

      // 清除已使用的訂單資訊
      localStorage.removeItem("selectedOrder");

      console.log("載入訂單資訊:", selectedOrder);
      console.log("是否有未付餘額:", hasUnpaidBalance.value);
    }
  } catch (error) {
    console.error("初始化錯誤:", error);
    // 使用預設資料
    hasUnpaidBalance.value = true; // 錯誤時預設顯示價格明細
  }
};

// 頁面載入時初始化
onMounted(() => {
  initializeData();
  console.log("房型資訊:", orderItems.value);
});
</script>

<style scoped>
.v-card {
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.v-btn {
  text-transform: none;
  font-weight: 500;
}

.bg-primary {
  background: linear-gradient(
    45deg,
    rgb(var(--v-theme-primary)),
    rgba(var(--v-theme-primary), 0.8)
  );
}

.v-list-item-title {
  font-weight: 500;
}

.v-list-item-subtitle {
  margin-top: 4px;
}

/* 覆蓋 Vuetify 的預設行為，讓文字能夠多行顯示 */
.v-list-item--one-line .v-list-item-subtitle {
  -webkit-line-clamp: unset !important;
  line-clamp: unset !important;
  overflow: visible !important;
  white-space: normal !important;
}

/* 訂單列表卡片樣式 */
.order-list {
  overflow: auto;
}
</style>
