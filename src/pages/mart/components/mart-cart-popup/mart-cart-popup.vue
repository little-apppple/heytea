<template>
	<uni-popup ref="popup" type="bottom" @change="change">
		<view class="cart-popup">
			<view class="header">
				<view class="title">购物车</view>
				<view class="d-flex align-items-center" @tap="clear">
					<image src="/static/images/common/delete.png" class="delete-btn"></image>
					<view>清空</view>
				</view>
			</view>
			<scroll-view scroll-y class="content">
				<view class="wrapper">
					<view class="list">
						<view class="item" v-for="(item, index) in cart" :key="index">
							<image :src="item.thumbnail" mode="aspectFill" class="image"></image>
							<view class="info">
								<view class="name">{{ item.name }}</view>
								<view class="price">¥{{ (item.salePrice / 100).toFixed(2) }}</view>
							</view>
							<view class="actions">
								<image
									src="/static/images/common/round_minus.png"
									class="action-btn"
									@tap="minus(item)"
								></image>
								<text class="num">{{ item.number }}</text>
								<image
									src="/static/images/common/round_add_normal.png"
									class="action-btn"
									@tap="add(item)"
								></image>
							</view>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>
	</uni-popup>
</template>

<script>
	import uniPopup from '@/components/uni-popup/uni-popup.vue'

	export default {
		components: { uniPopup },
		props: {
			cart: { type: Array, default: () => [] }
		},
		methods: {
			open() { this.$refs['popup'].open() },
			close() { this.$refs['popup'].close() },
			change({ show }) { this.$emit('change', show) },
			add(item) { this.$emit('add', item) },
			minus(item) { this.$emit('minus', item) },
			clear() {
				uni.showModal({
					content: '清空购物车',
					confirmColor: '#DBA871',
					success: res => { if (res.confirm) this.$emit('clear') }
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.cart-popup {
		background-color: $bg-color-white;
		padding-bottom: env(safe-area-inset-bottom, 0);
	}

	.header {
		padding: 24rpx 30rpx;
		display: flex;
		justify-content: space-between;
		align-items: center;
		border-bottom: 1rpx solid rgba($border-color, 0.6);

		.title {
			font-size: $font-size-lg;
			font-weight: 600;
			color: $text-color-base;
		}

		.delete-btn {
			width: 40rpx;
			height: 40rpx;
			margin-right: 8rpx;
		}
	}

	.content {
		max-height: calc(100vh - 500rpx);

		.wrapper {
			padding: 0 30rpx;
		}

		.list {
			display: flex;
			flex-direction: column;

			.item {
				display: flex;
				align-items: center;
				padding: 24rpx 0;
				border-bottom: 1rpx solid rgba($border-color, 0.3);

				.image {
					width: 140rpx;
					height: 105rpx;
					border-radius: $border-radius-base;
					flex-shrink: 0;
					margin-right: 20rpx;
					background-color: $bg-color;
				}

				.info {
					flex: 1;
					display: flex;
					flex-direction: column;
					gap: 8rpx;
					overflow: hidden;
					padding-right: 16rpx;

					.name {
						font-size: $font-size-medium;
						color: $text-color-base;
						overflow: hidden;
						text-overflow: ellipsis;
						white-space: nowrap;
					}

					.price {
						font-size: $font-size-sm;
						color: $color-primary;
						font-weight: 500;
					}
				}

				.actions {
					flex-shrink: 0;
					display: flex;
					align-items: center;
					gap: 12rpx;

					.num {
						font-size: $font-size-lg;
						color: $text-color-base;
						min-width: 40rpx;
						text-align: center;
					}

					.action-btn {
						width: 48rpx;
						height: 48rpx;
					}
				}
			}
		}
	}
</style>
