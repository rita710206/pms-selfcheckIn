<template>
  <v-container fluid class="fill-height LOGIN">
    <v-row justify="center" align="center" class="fill-height">
      <v-col cols="12" sm="8" md="6" lg="6" xl="3" class="">
        <v-card class="mx-auto bg-white" elevation="8" rounded="lg">
          <!-- Logo 區域 -->
          <v-card-title class="text-center py-8">
            <v-img
              src="@/assets/logo.png"
              alt="系統Logo"
              max-width="300"
              class="mx-auto mb-6 mt-6"
              contain
            ></v-img>
            <!-- <div class="text-h4 text-primary mb-2">自助櫃台系統</div>
            <div class="text-body-1 text-medium-emphasis">請選擇操作方式</div>-->
          </v-card-title>

          <v-card-text class="px-8 pb-8">
            <!-- 帳號輸入欄位 -->
            <v-text-field
              v-model="username"
              label="訂房者資料"
              placeholder="請輸入您的電話/Email(二擇一)"
              prepend-inner-icon="mdi-account-outline"
              variant="outlined"
              rounded="pill"
              class="custom-rounded-field mb-6"
              clearable
            ></v-text-field>

            <!-- 我要報到按鈕 -->
            <v-btn
              color="black"
              size="x-large"
              variant="elevated"
              block
              class="mb-6"
              @click="goToCheckin"
            >
              <v-icon icon="mdi-account-check" start></v-icon>
              我要報到
            </v-btn>

            <!-- 說明文字 -->
            <div class="text-center">
              <p class="text-body-2">
                請輸入您的訂房者資料後點選報到按鈕<br />
                開始進行自助報到流程
              </p>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

// 響應式資料
const username = ref("");

// 我要報到功能
const goToCheckin = () => {
  // 如果有輸入帳號，可以帶到報到頁面
  if (username.value) {
    // 儲存帳號資訊供報到頁面使用
    localStorage.setItem("tempUsername", username.value);
  }

  // 導向報到頁面
  router.push("/checkin");
};
</script>

<style scoped>
.fill-height {
  min-height: 100vh;
}

.v-card {
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
}

.v-btn {
  text-transform: none;
  font-weight: 500;
}

.text-primary {
  color: rgb(var(--v-theme-primary)) !important;
}

.v-divider {
  margin: 0;
}
</style>
