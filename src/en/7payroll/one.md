# Payroll Schedule
 ### Select Payroll Schedule, you can see the information of each initiated payroll.


|Create Time|Schedule No|Payroll Name|Amount|Count|
|------- |------- |------- |----|-----|
|Schedule Time|Remark|Status|Action||

#### Payroller type contains three kinds of permissions, Maker --> Checker --> Authorizer, which are described in the notes when applying for backend account in the file.。
- ##### If you want to do a 3-step audit, you need to create an account to do all three steps, and choose maker, checker, and authoriser for the payroller type.
- ##### If you want to go for a 2-step review, choose maker and authorizer for the payroller type.
- ##### If you don't need an audit, choose authorize for the payroller type.
- ##### Normal flow status: Submitted (pending review)-->Reviewed (pending approval)-->Approved (pending release)-->Release successful
### 1.Maker Permissions
#### 1.1Tap the TEMPLATE button to get the latest payroll template, it is recommended to get the latest template file every time you use the payroll feature.
![7.1-2](/7.1-2.png)
#### 1.2 Please change the name of the file first, you can note the date of the day on the name, name example: SK99_Payroll_ 20240908
![7.1-3](/7.1-3.png)
#### 1.3 Please follow the guidelines of the form to fill in the payee information, some fields are drop-down options, please do not modify the information. If you do not see the option you want, it means that the channel does not accept this document or message.
![3.11-3](/3.11-3.png)
#### 1.4Tap the CREATE button to submit a proxy message, and you can choose to proxy immediately or schedule a time to proxy.
![7.1-4](/7.1-4.png)
#### 1.5Reconciliation of proxy details and further checking of proxy information to be submitted
![7.1-5](/7.1-5.png)
#### 1.6Successful submission, pending review status
![7.1-6](/7.1-6.png)
#### 1.7The page generates a record of the corresponding proxy submission and its status.
![7.1-7](/7.1-7.png)
- ##### 1.71Mouse over the status, it will show all the status flow of this generation of hair
![7.1-11](/7.1-11.png)
- ##### 1.72Returned orders can be resubmitted by clicking the Details button in the lower right corner of the page and clicking the Modify button; rejected transactions need to be re-created on behalf of the order.
![7.1-12](/7.1-12.png)
### 2.Checker Permissions
#### 2.1The number of orders to be reviewed will be displayed in the upper right corner
![7.1-8](/7.1-8.png)
#### 2.2Tap the details button for each record to go to the review page
![7.1-9](/7.1-9.png)
#### 2.2Comment box is required when the result of the review is rejected or returned
![7.1-10](/7.1-10.png)
#### 2.3Pending approval status after review
![7.1-13](/7.1-13.png)
### 3.Authorizer permissions
#### 3.1The number of pending orders will be displayed in the upper right corner
![7.1-14](/7.1-14.png)
#### 3.2Click on the Details button to approve this order or click on the Batch Approval button for batch approval.
![7.1-15](/7.1-15.png)
#### 3.3Comment box is required when the result of the approval is rejected or returned
![7.1-16](/7.1-16.png)
#### 3.4Orders processed immediately after approval go to Issued status, and orders booked for processing go to Pending status.
![7.1-17](/7.1-17.png)