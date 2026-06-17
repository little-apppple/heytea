<template>
	<view>
		<uni-transition
			:mode-class="['slide-bottom']"
			:show="cartNum > 0"
			:styles="barStyles"
		>
			<view class="bar-inner">
				<view class="left" @tap="openPopup">
					<view class="bag-wrapper">
						<image
							src="/static/images/index/icon_shopping_bag.png"
							class="bag-icon"
						></image>
						<view class="badge">{{ cartNum }}</view>
					</view>
					<view class="total">¥{{ totalPrice }}</view>
				</view>
				<button class="checkout-btn" @tap="goCheckout">结算</button>
			</view>
		</uni-transition>
		<MartCartPopup
			:cart="cart"
			ref="popup"
			@add="add"
			@minus="minus"
			@clear="clear"
		/>
	</view>
</template>

<script>
	import uniTransition from '@/components/uni-transition/uni-transition.vue'
	import MartCartPopup from '../mart-cart-popup/mart-cart-popup.vue'

	export default {
		name: 'MartCartBar',
		components: { uniTransition, MartCartPopup },
		props: {
			cart: { type: Array, default: () => [] }
		},
		computed: {
			cartNum() {
				return this.cart.reduce((a, c) => a + c.number, 0)
			},
			totalPrice() {
				const t = this.cart.reduce((a, c) => a + c.number * c.salePrice / 100, 0)
				return t.toFixed(2)
			}
		},
		data() {
			return {
				barStyles: {
					position: 'fixed',
					bottom: 0,
					width: '100%',
					zIndex: '995',
					height: '100rpx',
					background: 'linear-gradient(135deg, #2c2c2c, #1a1a1a)',
					display: 'flex',
					alignItems: 'center',
				}
			}
		},
		methods: {
			openPopup() { this.$refs['popup'].open() },
			add(item) { this.$emit('add', item) },
			minus(item) { this.$emit('minus', item) },
			clear() { this.$emit('clear') },
			goCheckout() { this.$emit('checkout') }
		},
		watch: {
			cartNum(val) {
				if (!val) this.$refs['popup']?.close()
			}
		}
	}
</script>

<style lang="scss" scoped>
	.bar-inner {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 20rpx;

		.left {
			display: flex;
			align-items: center;
			flex: 1;

			.bag-wrapper {
				width: 88rpx;
				height: 88rpx;
				border-radius: 100%;
				background: #fff;
				display: flex;
				align-items: center;
				justify-content: center;
				position: relative;
				margin-right: 20rpx;

				.bag-icon {
					width: 52rpx;
					height: 52rpx;
				}

				.badge {
					position: absolute;
					top: -4rpx;
					right: -4rpx;
					background-color: $color-primary;
					color: #fff;
					font-size: 20rpx;
					line-height: 32rpx;
					min-width: 32rpx;
					height: 32rpx;
					text-align: center;
					border-radius: 32rpx;
					padding: 0 6rpx;
				}
			}

			.total {
				font-size: $font-size-extra-lg;
				font-weight: 600;
				color: #fff;
			}
		}

		.checkout-btn {
			flex-shrink: 0;
			background-color: $color-primary !important;
			color: #fff !important;
			border: none !important;
			border-radius: 50rem !important;
			font-size: $font-size-medium !important;
			padding: 0 48rpx;
			line-height: 64rpx;
			height: 64rpx;
		}
	}
</style>
