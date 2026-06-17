<template>
	<view class="container">
		<swiper class="materials-swiper" :indicator-dots="true" :autoplay="true" :interval="3000" :duration="1000">
			<swiper-item v-for="(url, index) in detail.materialUrls" :key="index">
				<image :src="url" class="w-100" mode="widthFix"></image>
			</swiper-item>
		</swiper>
		<view class="p-30 bg-white mb-20">
			<view class="d-flex justify-content-between align-items-center mb-30">
				<view class="font-size-extra-lg text-color-primary font-weight-bold">￥{{ parseFloat(detail.salePrice / 100) }}</view>
				<view class="font-size-sm text-color-assist">{{ detail.itemSalesVolume }}人已购买</view>
			</view>
			<view class="font-size-extra-lg mb-10">{{ detail.name }}</view>
			<view class="font-size-sm text-color-assist">{{ detail.subName }}</view>
		</view>
		<view class="p-30 bg-white mb-20 font-size-sm">
			<view class="mb-40 d-flex">
				<view class="mr-40 text-color-assist">品牌</view>
				<view>喜茶</view>
			</view>
			<view class="d-flex align-items-center">
				<view class="mr-40 text-color-assist">发货</view>
				<view class="flex-fill d-flex justify-content-between align-items-center">
					<view class="d-flex align-items-center">
						<view>{{ detail.placeOfDispatch }}</view>
						<view class="divider" />
						<view>快递：￥{{ parseFloat(detail.freight / 100) }}</view>
					</view>
					<view class="text-color-assist">预计 {{ detail.daysAfterBuyRange }} 发货</view>
				</view>
			</view>
		</view>
		<view class="p-30 bg-white">
			<view class="mt-30 mb-30 text-center">商品详情</view>
			<jyf-parser :html="detail.describe" ref="article"></jyf-parser>
		</view>

		<!-- 底部导航 -->
		<view class="footer">
			<view class="grid">
				<view class="item" @tap="goMart">
					<image src="/static/images/mall/store_brh_home_page_normal.png"></image>
					<view>百货</view>
				</view>
				<view class="item">
					<image src="/static/images/mall/store_brh_service_normal.png"></image>
					<view>客服</view>
				</view>
			</view>
			<view class='btns'>
				<button class="btn-cart" @tap="addToCart">加入购物车</button>
				<button class="btn-buy" @tap="buyNow">立即购买</button>
			</view>
		</view>

		<!-- 购物车悬浮栏 -->
		<MartCartBar
			:cart="martCart"
			@add="addItem"
			@minus="removeItem"
			@clear="clearCart"
			@checkout="goCheckout"
		/>
	</view>
</template>

<script>
	import jyfParser from "@/components/jyf-parser/jyf-parser"
	import MartCartBar from './components/mart-cart-bar/mart-cart-bar.vue'
	import { mapState, mapActions } from 'pinia'
	import { useAppStore } from '@/store'

	export default {
		components: { jyfParser, MartCartBar },
		data() {
			return {
				detail: {
					salePrice: 0,
					itemSalesVolume: 0,
					name: '--',
					subName: '--',
					placeOfDispatch: '--',
					freight: '--',
					daysAfterBuyRange: '--'
				}
			}
		},
		computed: {
			...mapState(useAppStore, ['martCart'])
		},
		async created() {
			this.detail = await this.$api('martDetail')
		},
		methods: {
			...mapActions(useAppStore, ['ADD_TO_MART_CART', 'REMOVE_FROM_MART_CART', 'CLEAR_MART_CART']),
			goMart() {
				uni.switchTab({ url: '/pages/mart/mart' })
			},
			addToCart() {
				this.ADD_TO_MART_CART({
					id: this.detail.id,
					thumbnail: this.detail.materialUrls?.[0] || this.detail.thumbnail,
					name: this.detail.name,
					subName: this.detail.subName,
					salePrice: this.detail.salePrice,
					number: 1
				})
				uni.showToast({ title: '已加入购物车', icon: 'success' })
			},
			buyNow() {
				this.ADD_TO_MART_CART({
					id: this.detail.id,
					thumbnail: this.detail.materialUrls?.[0] || this.detail.thumbnail,
					name: this.detail.name,
					subName: this.detail.subName,
					salePrice: this.detail.salePrice,
					number: 1
				})
				uni.navigateTo({ url: '/pages/mart/mart-checkout' })
			},
			addItem(item) { this.ADD_TO_MART_CART({ ...item, number: 1 }) },
			removeItem(item) { this.REMOVE_FROM_MART_CART(item) },
			clearCart() { this.CLEAR_MART_CART() },
			goCheckout() { uni.navigateTo({ url: '/pages/mart/mart-checkout' }) }
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		height: auto;
		padding-bottom: 220rpx;
	}

	.materials-swiper {
		height: 750rpx;
	}

	.divider {
		width: 1rpx;
		background-color: rgba($color: $border-color, $alpha: 0.6);
		margin: 0 20rpx;
		height: 0.8rem;
	}

	.footer {
		height: 120rpx;
		padding: 10rpx 20rpx;
		position: fixed;
		bottom: 0;
		left: 0;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		background-color: #FFFFFF;
		z-index: 10;

		.grid {
			display: flex;
			align-items: center;
			font-size: $font-size-sm;

			.item {
				padding: 0 20rpx;
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				image {
					width: 48rpx;
					height: 48rpx;
					margin-bottom: 10rpx;
				}
			}
		}

		.btns {
			display: flex;
			gap: 20rpx;

			.btn-cart {
				font-size: $font-size-lg;
				padding: 0 40rpx;
				background-color: #fff !important;
				color: $color-primary !important;
				border: 2rpx solid $color-primary !important;
				border-radius: 50rem !important;
			}

			.btn-buy {
				font-size: $font-size-lg;
				padding: 0 40rpx;
				background-color: $color-primary !important;
				color: #fff !important;
				border: none !important;
				border-radius: 50rem !important;
			}
		}
	}
</style>
