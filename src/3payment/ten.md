# 工资单
 ### 在左侧功能选单区选中工资单，即可在右侧功能区看到发起的每笔工资单信息

|放款码|交易时间|手机号|账户|金额|
| ------- |------- |------- |------- |-------|
|Control No|Trans Date|Phone|Account No	|Amount|

|增值税金额|渠道|放款时间|状态|操作|
|------- |------- |------- |------- |----|
|VAT Amount|Merchant|Withdraw Time|Status|Action|

![3.10-1](/3.10-1.png)
- #### 您可以使用查询功能搜索对应的工资单交易的信息，点击每条记录Detail摁键可查看交易详情
![3.10-2](/3.10-2.png)
- #### 您可以点击CREATE摁键发起单笔工资单交易。
![3.10-3](/3.10-3.png)

| <div style="width:60px">错误代码</div>|系统信息|错误原因|解决方案|
| ------- |:------- |:------- |:------- |
|-1008|Control number is already exists|交易码重复|更换交易码|
|-1016|Insufficient balance|账户余额不足|充值|
|-1022|Invalid Account number|账户号无效|请检查收款人账户号|
|-1023|General System Error|技术问题|请用不同的交易码和新获取的模板重新上传交易|
|-1024|Same accountNo and amout can't be sent within 3 minutes|Gcash系统无法在三分钟内连续处理同一账户的交易|五分钟后再试|
|-1025|Remote server can't be reached，please try again|一般为网络问题|请用不同的交易码和新获取的模板重新上传交易|
|-1027|Wallet balance limit exceeded|根据GCash的交易政策，钱包限制由不同级别的验证设置|收款人的账户已达到限制。请尝试其他付款渠道。|
|-1028|Transaction limits exceeded|根据GCash的交易政策，钱包限制由不同级别的验证设置|收款人的账户已达到限制。请尝试其他付款渠道。|
|-9999|Connection Error|一般系统问题或互联网问题|请用不同的交易码和新获取的模板重新上传交易|
