# 余额

 ### 在左侧功能选单区选中余额（Balance），即可在右侧功能区看到详细的余额信息
![3.4-2](/3.4-2.png)
- #### 左上角可下拉打开查看不同类别的余额信息
![3.4-8](/3.4-8.png)
- #### 左下角可导出依据条件查询到的交易记录Excle
|交易时间|交易数量|交易金额|交易服务费|增值税金额|总金额|
|------|-----|----|----|------|:-----:|
|Trans Date|Count|Amount|Service Fee|VAT Amount	|Total Amount|

|取消数量|取消金额|取消退回服务费|CXL VAT|存款(PHP)|余额|
|------|-----|:----:|----|:-----:|-----|
|CXL Count|CXL Amount|CXL Fee|CXL VAT|Deposit (₱)	|Balance|
 ### 余额互转
#### 关联账户支持余额互转，可从余额支出账户（From）转入到余额收入账户（To），并自行设置转出金额（Transfer Amount）及备注（Memo）
![3.4-3](/3.4-3.png)
 ### 余额不足提醒
- #### 可设置账户余额不足提醒，可添加用于接收余额不足提醒的邮箱（Mail To）并设置最小余额提醒（Minimum Balance Alert）
![3.4-4](/3.4-4.png)
- #### 功能开启：使用余额不足提醒需打开该开关否则不生效
![3.4-5](/3.4-5.png)
 ### 放款余额及计算公式
- #### 放款 (依日期加载)
![3.4-6](/3.4-6.png)
- #### 计算公式：当日余额(Balance) = 前日余额(Balance) + 当日储值(deposit (PHP) ) – 当日放款总额(Total Amount) + 当日退款金额 (Cancel Amount)
 ### 收款余额及计算公式
- #### 收款 (依日期加载)
![3.4-7](/3.4-7.png)
- #### 计算公式：当日余额(Balance) = 前日余额(Balance) + 当日收款总额(Total Amount)(当日收款总额(Total Amount) = 当日收款金额(Collection Amount) – 当日收款手续费(Service Fee) – 当日收款税额(VAT Amount))