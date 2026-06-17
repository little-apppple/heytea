<template>
	<view class="container">
		<!-- 收货地址 -->
		<view class="section" @tap="chooseAddress">
			<view v-if="address && address.complete_address" class="address-info">
				<view class="name-phone">
					<text class="name">{{ address.name }}</text>
					<text class="phone">{{ address.phone }}</text>
				</view>
				<view class="addr">{{ address.complete_address }} {{ address.address }}</view>
			</view>
			<view v-else class="address-empty">
				<image src="/static/images/order/order_icon_address.png" class="addr-icon"></image>
				<text>请添加收货地址</text>
			</view>
			<image src="/static/images/common/black_arrow_right.png" class="arrow"></image>
		</view>

		<!-- 商品列表 -->
		<view class="section">
			<view class="section-title">商品列表</view>
			<view class="item" v-for="(item, index) in martCart" :key="index">
				<image :src="item.thumbnail" mode="aspectFill" class="item-img"></image>
				<view class="item-info">
					<view class="item-name">{{ item.name }}</view>
					<view class="item-meta" v-if="item.subName">{{ item.subName }}</view>
					<view class="item-bottom">
						<text class="item-price">¥{{ (item.salePrice / 100).toFixed(2) }}</text>
						<text class="item-qty">x{{ item.number }}</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 配送方式 -->
		<view class="section d-flex align-items-center justify-content-between">
			<text>配送方式</text>
			<text class="text-color-assist">快递配送</text>
		</view>

		<!-- 备注 -->
		<view class="section d-flex align-items-center justify-content-between">
			<text>备注</text>
			<navigator
				hover-class="none"
				class="text-color-assist"
				open-type="navigate"
				url="/pages/pay/remark"
			>{{ remark || '选填' }}</navigator>
		</view>

		<!-- 底部 -->
		<view class="footer">
			<view class="footer-left">
				<text>合计：</text>
				<text class="footer-price">¥{{ totalAmount }}</text>
			</view>
			<button class="pay-btn" @tap="pay">提交订单</button>
		</view>
	</view>
</template>

<script>
	import { mapState, mapActions } from 'pinia'
	import { useAppStore } from '@/store'

	export default {
		computed: {
			...mapState(useAppStore, ['martCart', 'address', 'remark']),
			totalAmount() {
				const t = this.martCart.reduce((a, c) => a + c.number * c.salePrice / 100, 0)
				return t.toFixed(2)
			}
		},
		methods: {
			...mapActions(useAppStore, ['CLEAR_MART_CART']),
			chooseAddress() {
				uni.navigateTo({ url: '/pages/addresses/addresses' })
			},
			pay() {
				if (!this.address) {
					uni.showToast({ title: '请添加收货地址', icon: 'none' })
					return
				}
				if (!this.martCart.length) {
					uni.showToast({ title: '购物车为空', icon: 'none' })
					return
				}
				uni.showModal({
					content: `确认支付 ¥${this.totalAmount}？`,
					confirmColor: '#DBA871',
					success: (res) => {
						if (res.confirm) {
							this.CLEAR_MART_CART()
							uni.showToast({ title: '提交成功', icon: 'success' })
							setTimeout(() => uni.navigateBack(), 1500)
						}
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		padding-bottom: 130rpx;
		min-height: 100vh;
		background-color: $bg-color;
	}

	.section {
		background: #fff;
		padding: 30rpx;
		margin-bottom: 16rpx;
		font-size: $font-size-medium;
		color: $text-color-base;

		.section-title {
			font-size: $font-size-lg;
			font-weight: 600;
			margin-bottom: 20rpx;
		}
	}

	/* 地址 */
	.address-info {
		display: flex;
		flex-direction: column;
		gap: 8rpx;

		.name-phone {
			display: flex;
			align-items: center;
			gap: 20rpx;

			.name {
				font-size: $font-size-lg;
				font-weight: 600;
			}
			.phone {
				font-size: $font-size-base;
				color: $text-color-assist;
			}
		}

		.addr {
			font-size: $font-size-base;
			color: $text-color-grey;
		}
	}

	.address-empty {
		display: flex;
		align-items: center;
		gap: 16rpx;
		color: $text-color-assist;

		.addr-icon {
			width: 40rpx;
			height: 40rpx;
		}
	}

	.arrow {
		width: 32rpx;
		height: 32rpx;
		position: absolute;
		right: 30rpx;
		top: 50%;
		transform: translateY(-50%);
	}

	/* 商品 */
	.item {
		display: flex;
		align-items: stretch;
		padding: 20rpx 0;
		border-bottom: 1rpx solid rgba($border-color, 0.3);

		&:last-child {
			border-bottom: none;
		}

		.item-img {
			width: 160rpx;
			height: 120rpx;
			border-radius: $border-radius-base;
			flex-shrink: 0;
			margin-right: 20rpx;
			background-color: $bg-color;
		}

		.item-info {
			flex: 1;
			display: flex;
			flex-direction: column;
			justify-content: space-between;

			.item-name {
				font-size: $font-size-medium;
				overflow: hidden;
				text-overflow: ellipsis;
				white-space: nowrap;
			}

			.item-meta {
				font-size: $font-size-sm;
				color: $text-color-assist;
			}

			.item-bottom {
				display: flex;
				justify-content: space-between;
				align-items: center;

				.item-price {
					font-size: $font-size-lg;
					color: $color-primary;
					font-weight: 600;
				}

				.item-qty {
					font-size: $font-size-base;
					color: $text-color-assist;
				}
			}
		}
	}

	/* 底部 */
	.footer {
		position: fixed;
		bottom: 0;
		left: 0;
		width: 100%;
		height: 100rpx;
		background: #fff;
		display: flex;
		align-items: center;
		justify-content: flex-end;
		padding: 0 30rpx;
		z-index: 10;
		box-shadow: 0 -2rpx 12rpx rgba(0,0,0,0.04);

		.footer-left {
			margin-right: 30rpx;
			font-size: $font-size-base;

			.footer-price {
				font-size: $font-size-extra-lg;
				font-weight: 700;
				color: $color-primary;
			}
		}

		.pay-btn {
			width: 240rpx;
			text-align: center;
			padding: 0;
			height: 76rpx;
			line-height: 76rpx;
			border-radius: 50rem !important;
			font-size: $font-size-lg;
			background-color: $color-primary !important;
			color: #fff !important;
			border: none !important;
		}
	}
</style>
