<template>
  <v-app-bar app elevation="2" class="bg-white">
    <v-btn icon @click="goBack">
      <v-icon>mdi-arrow-left</v-icon>
    </v-btn>
    <v-app-bar-title>住房登記</v-app-bar-title>
  </v-app-bar>

  <v-main class="mb-15 bg-white">
    <v-container class="pa-6" fluid>
      <v-row justify="center">
        <v-col cols="12" md="12">
          <!-- 第一個區塊：身份驗證 -->
          <v-card class="mb-4" elevation="4">
            <v-card-title class="py-4 line_b">
              <!-- <v-card-title class="py-4 bg-primary text-primary text-white">
              <v-icon icon="mdi-home" class="mr-3"></v-icon>-->
              <span class="material-symbols-outlined mr-3 icon">id_card</span>
              身份驗證
            </v-card-title>
            <v-card-text class="pa-6">
              <p class="text-body-1 mb-4">
                請上傳身份證正反面照片以完成身份驗證
              </p>

              <v-row>
                <v-col cols="12" md="6">
                  <div class="text-center">
                    <h2 class="mb-3">身份證正面</h2>
                    <v-card
                      class="upload-card mx-auto"
                      height="200"
                      variant="outlined"
                      @click="uploadIdFront"
                      :style="{ cursor: 'pointer' }"
                    >
                      <v-card-text
                        class="d-flex flex-column align-center justify-center h-100"
                      >
                        <v-icon
                          v-if="!idFrontImage"
                          icon="mdi-camera-plus"
                          size="48"
                          color="grey"
                        ></v-icon>
                        <v-img
                          v-else
                          :src="idFrontImage"
                          height="160"
                          contain
                        ></v-img>
                        <p class="text-body-2 text-grey mt-2">
                          {{ idFrontImage ? "重新上傳" : "點擊上傳" }}
                        </p>
                      </v-card-text>
                    </v-card>
                    <input
                      ref="idFrontInput"
                      type="file"
                      accept="image/*"
                      style="display: none"
                      @change="handleIdFrontUpload"
                    />
                  </div>
                </v-col>

                <v-col cols="12" md="6">
                  <div class="text-center">
                    <h2 class="mb-3">身份證反面</h2>
                    <v-card
                      class="upload-card mx-auto"
                      height="200"
                      variant="outlined"
                      @click="uploadIdBack"
                      :style="{ cursor: 'pointer' }"
                    >
                      <v-card-text
                        class="d-flex flex-column align-center justify-center h-100"
                      >
                        <v-icon
                          v-if="!idBackImage"
                          icon="mdi-camera-plus"
                          size="48"
                          color="grey"
                        ></v-icon>
                        <v-img
                          v-else
                          :src="idBackImage"
                          height="160"
                          contain
                        ></v-img>
                        <p class="text-body-2 text-grey mt-2">
                          {{ idBackImage ? "重新上傳" : "點擊上傳" }}
                        </p>
                      </v-card-text>
                    </v-card>
                    <input
                      ref="idBackInput"
                      type="file"
                      accept="image/*"
                      style="display: none"
                      @change="handleIdBackUpload"
                    />
                  </div>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>

          <!-- 第二個區塊：住房者資料 -->
          <v-card class="mb-4" elevation="4">
            <v-card-title
              class="py-4 d-flex justify-space-between align-center line_b"
              @click="expandedSections.guestInfo = !expandedSections.guestInfo"
              style="cursor: pointer"
            >
              <div class="d-flex align-center">
                <!--<v-icon icon="mdi-account-edit" class="mr-3"></v-icon>-->
                <span class="material-symbols-outlined mr-3 icon">Person</span>
                住房者資料
              </div>
              <v-icon
                :icon="
                  expandedSections.guestInfo
                    ? 'mdi-chevron-up'
                    : 'mdi-chevron-down'
                "
                class="ml-2"
              ></v-icon>
            </v-card-title>
            <v-expand-transition>
              <v-card-text v-show="expandedSections.guestInfo" class="pa-6">
                <v-form ref="guestForm" v-model="guestFormValid">
                  <v-row>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="guestInfo.name"
                        label="姓名"
                        placeholder="請輸入姓名（必填）"
                        prepend-inner-icon="mdi-account-outline"
                        variant="outlined"
                        :rules="nameRules"
                        required
                        rounded="pill"
                        class="custom-rounded-field"
                      ></v-text-field>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="guestInfo.idNumber"
                        label="身份證字號"
                        placeholder="請輸入身份證字號（必填）"
                        prepend-inner-icon="mdi-card-account-details-outline"
                        variant="outlined"
                        :rules="idRules"
                        required
                        rounded="pill"
                        class="custom-rounded-field"
                      ></v-text-field>
                    </v-col>

                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="guestInfo.phone"
                        label="聯絡電話"
                        placeholder="請輸入聯絡電話（必填）"
                        prepend-inner-icon="mdi-phone-outline"
                        variant="outlined"
                        :rules="phoneRules"
                        required
                        rounded="pill"
                        class="custom-rounded-field"
                      ></v-text-field>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="guestInfo.email"
                        label="Email"
                        placeholder="請輸入Email（選填）"
                        prepend-inner-icon="mdi-email-outline"
                        variant="outlined"
                        :rules="emailRules"
                        rounded="pill"
                        class="custom-rounded-field"
                      ></v-text-field>
                    </v-col>

                    <v-col cols="12" md="12">
                      <v-text-field
                        v-model="guestInfo.address"
                        label="聯絡地址"
                        placeholder="請輸入聯絡地址"
                        prepend-inner-icon="mdi-home-outline"
                        variant="outlined"
                        required
                        rounded="pill"
                        class="custom-rounded-field"
                      ></v-text-field>
                    </v-col>

                    <v-col cols="12" md="6">
                      <div class="guest-counter">
                        <span class="material-symbols-outlined icon"
                          >Face_6</span
                        >
                        <label
                          class="text-body-1 font-weight-medium mr-3 d-block"
                          >大人</label
                        >
                        <div class="d-flex align-center">
                          <v-btn
                            icon
                            size="small"
                            variant="outlined"
                            color="primary"
                            @click="decreaseAdults"
                            :disabled="guestInfo.adults <= 1"
                          >
                            <v-icon>mdi-minus</v-icon>
                          </v-btn>
                          <span class="mx-4 text-h6 font-weight-bold">{{
                            guestInfo.adults
                          }}</span>
                          <v-btn
                            icon
                            size="small"
                            variant="outlined"
                            color="primary"
                            @click="increaseAdults"
                            :disabled="guestInfo.adults >= 10"
                          >
                            <v-icon>mdi-plus</v-icon>
                          </v-btn>
                        </div>
                      </div>
                    </v-col>
                    <v-col cols="12" md="6">
                      <div class="guest-counter">
                        <span class="material-symbols-outlined icon">Face</span>
                        <label
                          class="text-body-1 font-weight-medium mr-3 d-block"
                          >小孩</label
                        >
                        <div class="d-flex align-center">
                          <v-btn
                            icon
                            size="small"
                            variant="outlined"
                            color="primary"
                            @click="decreaseChildren"
                            :disabled="guestInfo.children <= 0"
                          >
                            <v-icon>mdi-minus</v-icon>
                          </v-btn>
                          <span class="mx-4 text-h6 font-weight-bold">{{
                            guestInfo.children
                          }}</span>
                          <v-btn
                            icon
                            size="small"
                            variant="outlined"
                            color="primary"
                            @click="increaseChildren"
                            :disabled="guestInfo.children >= 8"
                          >
                            <v-icon>mdi-plus</v-icon>
                          </v-btn>
                        </div>
                      </div>
                    </v-col>
                  </v-row>
                </v-form>
              </v-card-text>
            </v-expand-transition>
          </v-card>

          <!-- 第三個區塊：訂單編號住房明細 -->
          <v-card class="mb-4" elevation="4">
            <v-card-title
              class="py-4 d-flex justify-space-between align-center line_b"
              @click="
                expandedSections.orderDetails = !expandedSections.orderDetails
              "
              style="cursor: pointer"
            >
              <div class="d-flex align-center">
                <!--<v-icon icon="mdi-clipboard-list" class="mr-3"></v-icon>-->
                <span class="material-symbols-outlined mr-3 icon"
                  >Receipt_Long</span
                >
                訂單編號：{{ orderInfo.orderNumber || "ORD20250926001" }}
              </div>
              <v-icon
                :icon="
                  expandedSections.orderDetails
                    ? 'mdi-chevron-up'
                    : 'mdi-chevron-down'
                "
                class="ml-2"
              ></v-icon>
            </v-card-title>
            <v-expand-transition>
              <v-card-text v-show="expandedSections.orderDetails" class="pa-6">
                <!-- 第一區塊：訂房者資料 -->
                <div class="mb-6">
                  <!--  <h4 class="text-h6 mb-3 text-green-darken-2">
                    <v-icon icon="mdi-account-circle" class="mr-2"></v-icon>
                    訂房者資料
                  </h4>-->
                  <v-card variant="outlined" class="pa-4">
                    <v-row dense>
                      <v-col cols="12" md="6">
                        <div class="info-item">
                          <span class="info-label">VIP卡號：</span>
                          <span class="info-value">{{
                            customerInfo.vipNumber
                          }}</span>
                        </div>
                      </v-col>
                      <v-col cols="12" md="6">
                        <div class="info-item">
                          <span class="info-label">訂單來源：</span>
                          <span class="info-value">{{
                            customerInfo.orderSource
                          }}</span>
                        </div>
                      </v-col>
                      <v-col cols="12" md="6">
                        <div class="info-item">
                          <span class="info-label">客戶姓名：</span>
                          <span class="info-value">{{
                            customerInfo.customerName
                          }}</span>
                        </div>
                      </v-col>
                      <v-col cols="12" md="6">
                        <div class="info-item">
                          <span class="info-label">國籍：</span>
                          <span class="info-value">{{
                            customerInfo.nationality
                          }}</span>
                        </div>
                      </v-col>
                      <v-col cols="12" md="6">
                        <div class="info-item">
                          <span class="info-label">性別：</span>
                          <span class="info-value">{{
                            customerInfo.gender
                          }}</span>
                        </div>
                      </v-col>
                      <v-col cols="12" md="6">
                        <div class="info-item">
                          <span class="info-label">電話：</span>
                          <span class="info-value">{{
                            customerInfo.phone
                          }}</span>
                        </div>
                      </v-col>
                      <v-col cols="12" md="6">
                        <div class="info-item">
                          <span class="info-label">出生日期：</span>
                          <span class="info-value">{{
                            customerInfo.birthDate
                          }}</span>
                        </div>
                      </v-col>
                      <v-col cols="12" md="6">
                        <div class="info-item">
                          <span class="info-label">MAIL：</span>
                          <span class="info-value">{{
                            customerInfo.email
                          }}</span>
                        </div>
                      </v-col>
                      <v-col cols="12" md="6">
                        <div class="info-item">
                          <span class="info-label">公司名稱：</span>
                          <span class="info-value">{{
                            customerInfo.companyName
                          }}</span>
                        </div>
                      </v-col>
                      <v-col cols="12" md="6">
                        <div class="info-item">
                          <span class="info-label">統一編號：</span>
                          <span class="info-value">{{
                            customerInfo.taxNumber
                          }}</span>
                        </div>
                      </v-col>
                      <v-col cols="12" md="6">
                        <div class="info-item">
                          <span class="info-label">車號：</span>
                          <span class="info-value">{{
                            customerInfo.carNumber
                          }}</span>
                        </div>
                      </v-col>
                    </v-row>
                  </v-card>
                </div>

                <!-- 第二區塊：房間資料 -->
                <div class="mb-6">
                  <!--<h4 class="text-h6 mb-3 text-green-darken-2">
                    <v-icon icon="mdi-bed" class="mr-2"></v-icon>
                    房間資料
                  </h4>-->
                  <v-card variant="outlined">
                    <v-list>
                      <v-list-item
                        v-for="(room, index) in roomData"
                        :key="index"
                        class="px-4 py-3"
                        :class="{ 'border-b': index < roomData.length - 1 }"
                      >
                        <!-- <template v-slot:prepend>
                          <v-avatar color="green" size="32">
                            <v-icon
                              icon="mdi-door"
                              color="white"
                              size="16"
                            ></v-icon>
                          </v-avatar>
                        </template> -->
                        <v-list-item-title class="floorAndRoom">
                          {{ room.floorRoom }}
                        </v-list-item-title>
                        <v-list-item-title class="roomTypeName">
                          {{ room.roomType }}
                        </v-list-item-title>
                        <v-list-item-subtitle>
                          <div class="text-body-2">
                            <span class="mr-4">專案：{{ room.plan }}</span>
                            <span>入住日期：{{ room.checkInDate }}</span>
                          </div>
                        </v-list-item-subtitle>
                      </v-list-item>
                    </v-list>
                  </v-card>
                </div>

                <!-- 第三區塊：加購明細 -->
                <div class="mb-6">
                  <!--  <h4 class="text-h6 mb-3 text-green-darken-2">
                    <v-icon icon="mdi-plus-circle" class="mr-2"></v-icon>
                    加購明細
                  </h4>-->
                  <v-card variant="outlined" class="pa-4">
                    <v-row dense>
                      <v-col cols="12" md="12">
                        <div class="addon-item">
                          <span class="addon-label">加人費：</span>
                          <span class="addon-value"
                            >NT$ {{ additionalServices.extraPersonFee }}</span
                          >
                        </div>
                      </v-col>
                      <v-col cols="12" md="12">
                        <div class="addon-item">
                          <span class="addon-label">加床費：</span>
                          <span class="addon-value"
                            >NT$ {{ additionalServices.extraBedFee }}</span
                          >
                        </div>
                      </v-col>
                      <v-col cols="12" md="12">
                        <div class="addon-item">
                          <span class="addon-label">房間加購：</span>
                          <span class="addon-value"
                            >NT$ {{ additionalServices.roomAddons }}</span
                          >
                        </div>
                      </v-col>
                      <v-col cols="12" md="12">
                        <div class="addon-item">
                          <span class="addon-label">其他加購：</span>
                          <span class="addon-value"
                            >NT$ {{ additionalServices.otherAddons }}</span
                          >
                        </div>
                      </v-col>
                    </v-row>
                  </v-card>
                </div>

                <!-- 第四區塊：價格明細 -->
                <div class="mb-3">
                  <!-- <h4 class="text-h6 mb-3 text-green-darken-2">
                    <v-icon icon="mdi-currency-usd" class="mr-2"></v-icon>
                    價格明細
                  </h4>-->
                  <v-card variant="outlined">
                    <v-card-text class="pa-4">
                      <v-row dense>
                        <v-col cols="12" md="12">
                          <div class="price-item">
                            <div class="price-label">共計</div>
                            <div class="price-value text-shades-darken-1">
                              NT$ {{ priceDetails.total }}
                            </div>
                          </div>
                        </v-col>
                        <v-col cols="12" md="12">
                          <div class="price-item">
                            <div class="price-label">已收訂金</div>
                            <div class="price-value text-shades-darken-1">
                              NT$ {{ priceDetails.deposit }}
                            </div>
                          </div>
                        </v-col>
                        <v-col cols="12" md="12">
                          <div class="price-item">
                            <div class="price-label">未收餘額</div>
                            <div
                              class="price-value text-h6 font-weight-bold text-red-darken-2 font-weight-medium"
                            >
                              NT$ {{ priceDetails.balance }}
                            </div>
                          </div>
                        </v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>
                </div>
              </v-card-text>
            </v-expand-transition>
          </v-card>

          <!-- 第四個區塊：入住須知 -->
          <v-card class="mb-4" elevation="4">
            <v-card-title
              class="py-4 d-flex justify-space-between align-center line_b"
              @click="expandedSections.terms = !expandedSections.terms"
              style="cursor: pointer"
            >
              <div class="d-flex align-center">
                <!-- <v-icon icon="mdi-information" class="mr-3"></v-icon>-->
                <span class="material-symbols-outlined mr-3 icon"
                  >Note_Alt</span
                >
                入住須知
              </div>
              <v-icon
                :icon="
                  expandedSections.terms ? 'mdi-chevron-up' : 'mdi-chevron-down'
                "
                class="ml-2"
              ></v-icon>
            </v-card-title>
            <v-expand-transition>
              <v-card-text v-show="expandedSections.terms" class="pa-6">
                <div class="terms-content">
                  <div class="contentscroll">
                    <h4 class="mb-3">重要事項</h4>
                    <ul class="mb-4">
                      <li class="mb-2">
                        入住時間：下午 15:00 後，退房時間：上午 11:00 前
                      </li>
                      <li class="mb-2">
                        房內禁止吸菸，違者將收取清潔費用 NT$3,000
                      </li>
                      <li class="mb-2">請愛惜房內設施，如有損壞將照價賠償</li>
                      <li class="mb-2">房內提供免費 Wi-Fi，密碼請洽櫃台</li>
                      <li class="mb-2">貴重物品請使用房內保險箱或寄存櫃台</li>
                    </ul>

                    <h4 class="mb-3">服務設施</h4>
                    <ul class="mb-4">
                      <li class="mb-2">24小時櫃台服務</li>
                      <li class="mb-2">免費停車場</li>
                      <li class="mb-2">健身房開放時間：06:00-22:00</li>
                      <li class="mb-2">游泳池開放時間：07:00-21:00</li>
                      <li class="mb-2">24小時櫃台服務</li>
                      <li class="mb-2">免費停車場</li>
                      <li class="mb-2">健身房開放時間：06:00-22:00</li>
                      <li class="mb-2">游泳池開放時間：07:00-21:00</li>
                      <li class="mb-2">24小時櫃台服務</li>
                      <li class="mb-2">免費停車場</li>
                      <li class="mb-2">健身房開放時間：06:00-22:00</li>
                      <li class="mb-2">游泳池開放時間：07:00-21:00</li>
                      <li class="mb-2">24小時櫃台服務</li>
                      <li class="mb-2">免費停車場</li>
                      <li class="mb-2">健身房開放時間：06:00-22:00</li>
                      <li class="mb-2">游泳池開放時間：07:00-21:00</li>
                    </ul>
                  </div>
                  <v-checkbox
                    v-model="agreeTerms"
                    color="orange"
                    :rules="termsRules"
                    required
                  >
                    <template v-slot:label>
                      <span class="text-body-1">
                        我已詳細閱讀並同意以上入住須知條款
                      </span>
                    </template>
                  </v-checkbox>
                </div>
              </v-card-text>
            </v-expand-transition>
          </v-card>

          <!-- 第五個區塊：入住者簽名 -->
          <v-card class="mb-6" elevation="4">
            <!--<v-card-title class="py-4 bg-purple text-white">-->
            <v-card-title class="py-4 line_b">
              <!--<v-icon icon="mdi-draw" class="mr-3"></v-icon>-->
              <span class="material-symbols-outlined mr-3 icon">Signature</span>
              住房者簽名
            </v-card-title>
            <v-card-text class="pa-6">
              <p class="text-body-1 mb-4">請在下方區域進行電子簽章</p>

              <v-card
                class="signature-pad mx-auto mb-4"
                height="200"
                variant="outlined"
              >
                <canvas
                  ref="signatureCanvas"
                  width="600"
                  height="200"
                  @mousedown="startDrawing"
                  @mousemove="draw"
                  @mouseup="stopDrawing"
                  @touchstart="startDrawing"
                  @touchmove="draw"
                  @touchend="stopDrawing"
                  style="cursor: crosshair; width: 100%; height: 100%"
                ></canvas>
              </v-card>

              <div class="text-center">
                <v-btn
                  color="grey"
                  variant="outlined"
                  @click="clearSignature"
                  class="mr-3"
                >
                  <v-icon icon="mdi-eraser" start></v-icon>
                  清除簽名
                </v-btn>
                <v-chip
                  :color="hasSignature ? 'success' : 'grey'"
                  variant="elevated"
                >
                  {{ hasSignature ? "已簽名" : "尚未簽名" }}
                </v-chip>
              </div>
            </v-card-text>
          </v-card>

          <!-- 我要報到按鈕 -->
          <div class="check-in">
            <v-btn
              :disabled="!canSubmit || submitting"
              :loading="submitting"
              color="primary"
              size="x-large"
              variant="elevated"
              block
              @click="submitRegistration"
            >
              <!--  <v-icon icon="mdi-check-circle" start size="large"></v-icon>-->
              <span class="text-h5 font-weight-bold">我要報到</span>
            </v-btn>
          </div>
        </v-col>
      </v-row>
    </v-container>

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
        <h2 class="text-h5 text-warning mb-4">報到完成！</h2>
        <p class="text-body-1 mb-4">
          感謝 <strong>{{ guestInfo.name }}</strong> 完成住房登記<br />
          報到時間：{{ registrationTime }}<br />
          房間準備中，請稍後前往櫃台取得房卡
        </p>
        <v-btn
          color="warning"
          variant="elevated"
          size="large"
          @click="goToHome"
        >
          完成
        </v-btn>
      </v-card>
    </v-dialog>
  </v-main>
</template>

<script setup>
import { ref, reactive, computed, nextTick, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

// 身份證上傳相關
const idFrontImage = ref(null);
const idBackImage = ref(null);
const idFrontInput = ref(null);
const idBackInput = ref(null);

// 入住者資料
const guestFormValid = ref(false);
const guestInfo = reactive({
  name: "",
  idNumber: "",
  phone: "",
  email: "",
  address: "",
  adults: 1,
  children: 0,
});

// 訂單資料
const orderInfo = reactive({
  orderNumber: "ORD20250926001",
  appointmentTime: "2025/09/26 14:30",
});

// 客戶資料
const customerInfo = reactive({
  vipNumber: "E15868",
  orderSource: "電話",
  customerName: "莊偉根",
  nationality: "TW",
  gender: "男",
  phone: "0939508359",
  birthDate: "1980-07-20",
  email: "123@gmail.com",
  companyName: "台達電子工業股份有限公司",
  taxNumber: "34051920",
  carNumber: "R34051920",
});

// 房間資料
const roomData = ref([
  {
    floorRoom: "3F-301",
    roomType: "豪華雙人房",
    plan: "平日商務專案",
    checkInDate: "2025/09/26 - 2025/09/27",
  },
  {
    floorRoom: "5F-502",
    roomType: "精致單人房",
    plan: "連假休閒專案",
    checkInDate: "2025/09/26 - 2025/09/28",
  },
  {
    floorRoom: "4F-403",
    roomType: "標準雙人房",
    plan: "週末度假專案",
    checkInDate: "2025/09/26 - 2025/09/29",
  },
]);

// 加購明細
const additionalServices = reactive({
  extraPersonFee: "800",
  extraBedFee: "1,200",
  roomAddons: "500",
  otherAddons: "300",
});

// 價格明細
const priceDetails = reactive({
  total: "15,800",
  deposit: "5,000",
  balance: "10,800",
});

// 條款同意
const agreeTerms = ref(false);

// 電子簽名相關
const signatureCanvas = ref(null);
const hasSignature = ref(false);
const isDrawing = ref(false);
const ctx = ref(null);

// 表單狀態
const submitting = ref(false);
const successDialog = ref(false);
const registrationTime = ref("");

// 驗證規則
const nameRules = [
  (v) => !!v || "請輸入姓名",
  (v) => (v && v.length >= 2) || "姓名至少需要2個字符",
];

const idRules = [
  (v) => !!v || "請輸入身份證字號",
  (v) => /^[A-Z][12]\d{8}$/.test(v) || "身份證字號格式不正確",
];

const phoneRules = [
  (v) => !!v || "請輸入聯絡電話",
  (v) => /^09\d{8}$/.test(v) || "請輸入正確的手機號碼",
];

const emailRules = [(v) => !v || /.+@.+\..+/.test(v) || "Email格式不正確"];

const termsRules = [(v) => !!v || "請同意入住須知條款"];

// 展開收合狀態
const expandedSections = reactive({
  guestInfo: true, // 入住者資料
  orderDetails: true, // 訂單編號住房明細
  terms: true, // 入住須知
});

// 檢查是否可以提交
const canSubmit = computed(() => {
  return (
    idFrontImage.value &&
    idBackImage.value &&
    guestInfo.name &&
    guestInfo.idNumber &&
    guestInfo.phone &&
    agreeTerms.value &&
    hasSignature.value
  );
});

onMounted(() => {
  // 初始化簽名畫布
  nextTick(() => {
    if (signatureCanvas.value) {
      ctx.value = signatureCanvas.value.getContext("2d");
      ctx.value.lineCap = "round";
      ctx.value.lineJoin = "round";
      ctx.value.strokeStyle = "#000";
      ctx.value.lineWidth = 2;
    }
  });

  // 從 localStorage 讀取訂單資料
  const storedOrder = localStorage.getItem("selectedOrder");
  if (storedOrder) {
    const order = JSON.parse(storedOrder);
    orderInfo.orderNumber = order.orderNumber || "ORD20250926001";
    orderInfo.appointmentTime = order.appointmentTime || "2025/09/26 14:30";
  }
});

// 大人小孩計數器功能
const increaseAdults = () => {
  if (guestInfo.adults < 10) {
    guestInfo.adults++;
  }
};

const decreaseAdults = () => {
  if (guestInfo.adults > 1) {
    guestInfo.adults--;
  }
};

const increaseChildren = () => {
  if (guestInfo.children < 8) {
    guestInfo.children++;
  }
};

const decreaseChildren = () => {
  if (guestInfo.children > 0) {
    guestInfo.children--;
  }
};

// 身份證上傳功能
const uploadIdFront = () => {
  idFrontInput.value.click();
};

const uploadIdBack = () => {
  idBackInput.value.click();
};

const handleIdFrontUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      idFrontImage.value = e.target.result;
    };
    reader.readAsDataURL(file);
  }
};

const handleIdBackUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      idBackImage.value = e.target.result;
    };
    reader.readAsDataURL(file);
  }
};

// 電子簽名功能
const getMousePos = (e) => {
  const rect = signatureCanvas.value.getBoundingClientRect();
  const scaleX = signatureCanvas.value.width / rect.width;
  const scaleY = signatureCanvas.value.height / rect.height;

  return {
    x: (e.clientX - rect.left) * scaleX,
    y: (e.clientY - rect.top) * scaleY,
  };
};

const startDrawing = (e) => {
  e.preventDefault();
  isDrawing.value = true;

  const pos = e.type.includes("touch")
    ? {
        x:
          (e.touches[0].clientX -
            signatureCanvas.value.getBoundingClientRect().left) *
          (signatureCanvas.value.width /
            signatureCanvas.value.getBoundingClientRect().width),
        y:
          (e.touches[0].clientY -
            signatureCanvas.value.getBoundingClientRect().top) *
          (signatureCanvas.value.height /
            signatureCanvas.value.getBoundingClientRect().height),
      }
    : getMousePos(e);

  ctx.value.beginPath();
  ctx.value.moveTo(pos.x, pos.y);
};

const draw = (e) => {
  if (!isDrawing.value) return;
  e.preventDefault();

  const pos = e.type.includes("touch")
    ? {
        x:
          (e.touches[0].clientX -
            signatureCanvas.value.getBoundingClientRect().left) *
          (signatureCanvas.value.width /
            signatureCanvas.value.getBoundingClientRect().width),
        y:
          (e.touches[0].clientY -
            signatureCanvas.value.getBoundingClientRect().top) *
          (signatureCanvas.value.height /
            signatureCanvas.value.getBoundingClientRect().height),
      }
    : getMousePos(e);

  ctx.value.lineTo(pos.x, pos.y);
  ctx.value.stroke();
  hasSignature.value = true;
};

const stopDrawing = (e) => {
  if (!isDrawing.value) return;
  e.preventDefault();
  isDrawing.value = false;
};

const clearSignature = () => {
  ctx.value.clearRect(
    0,
    0,
    signatureCanvas.value.width,
    signatureCanvas.value.height
  );
  hasSignature.value = false;
};

// 提交登記
const submitRegistration = async () => {
  submitting.value = true;

  // 模擬提交過程
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // 設定登記時間
  registrationTime.value = new Date().toLocaleString("zh-TW", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });

  submitting.value = false;
  successDialog.value = true;
};

// 返回功能
const goBack = () => {
  router.push("/detail");
};

// 回到首頁
const goToHome = () => {
  localStorage.removeItem("selectedOrder");
  localStorage.removeItem("accountNumber");
  successDialog.value = false;
  router.push("/");
};
</script>

<style scoped></style>
