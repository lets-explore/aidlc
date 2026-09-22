# RTPClient

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class RTPClient extends java.lang.Object`

This class provides functions for Real-Time Position clients to subscribe/unsubscribe to RTPE Pages.

## Constructors

### `RTPClient`

```java
public RTPClient()
```

No description documented.

## Methods

### `Create`

```java
public static int Create(int subscribe_all, int expanded_pages, IRTPClientPagesOnlineCallback pages_online_cb, IRTPClientBatchCallback batch_cb, IRTPClientIncCallback inc_cb, IRTPClientStatusCallback status_cb, Table clientdata) throws OException
```

This function registers the caller as a client to the RTPCLIENT Proxy API.

**Parameters**
- subscribe_all - a flag instructing the client to subscribe to all online pages. As new pages come online, the client will subscribe. As pages go offline, the client will unsubscribe. If subscribe_all is set, there should be no need to call RTPCLIENT_Subscribe() to subscribe to any additional pages. 1 = Subscribe On All Pages 0 = Do Not Subscribe On Any Pages
- expanded_pages - Flag indicating pages are expanded to include row headers and sums. 1 = Expand all pages 2 = Do not expand any pages
- pages_online_cb - callback function for online pages. This callback is optional. If you do not wish to have a Pages Online Callback, 0 should be passed in here.
- batch_cb - callback function for batch updates.This callback is required
- inc_cb - callback function for incremental updates. This callback is optional. If you do not wish to have an Incremental Callback function, 0 should be passed in here.
- status_cb - callback function for page status changes. This callback is optional. If you do not wish to have a Page Status Callback, 0 should be passed in here.
- clientdata - Client info. A pointer or any Long value to be passed to the callback functions.

**Returns:** The function returns a proxy handle. This proxy handle will be needed in the following functions. RTPCLIENT_Subscribe RTPCLIENT_Destroy RTPCLIENT_GetAllSubscriptions

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** NTK_RTPCLIENT_Create

**Example:** Toolkit function. No example available.

### `SubscribePage`

```java
public static int SubscribePage(int proxy_handle, int rtp_defn_id, java.lang.String page_subject) throws OException
```

Subscribe the page to the specified client proxy handle created from RTPCLIENT_Create and the rtp definition id. PREREQUISITES: A proxy handle to a subscription is required. This is created by calling RTPCLIENT_Subscribe.

**Parameters**
- proxy_handle - A client proxy handle. The client proxy handle is returned from RTPCLIENT_Create.
- rtp_defn_id - rtp definition id
- page_subject - rtp page subject

**Returns:** returns a page handle on success. 0 on failure.

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** NTK_RTPCLIENT_Subscribe

**Example:** Toolkit function. No example available.

### `UnsubscribePage`

```java
public static int UnsubscribePage(int page_handle) throws OException
```

Unsubscribe to a rtp page.

**Parameters**
- page_handle - page handle return from RTPCLIENT_Subscribe

**Returns:** 1 for success, 0 for failure

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** NTK_RTPCLIENT_Unsubscribe

**Example:** Toolkit function. No example available.

### `Destroy`

```java
public static int Destroy(int proxy_handle) throws OException
```

This function destroys RTPCLIENT, unsubscribing to all pages.

**Parameters**
- proxy_handle - A client proxy handle. The client proxy handle is returned from RTPCLIENT_Create.

**Returns:** 1 on success, 0 on failure.

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** NTK_RTPCLIENT_Destroy

**Example:** Toolkit function. No example available.

### `GetAllSubscriptions`

```java
public static Table GetAllSubscriptions(int proxy_handle) throws OException
```

Returns a table with current subscription information.

**Parameters**
- proxy_handle - proxy handle from RTPClIENT_Create

**Returns:** table that contains the subscription information.

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** NTK_RTPCLIENT_GetAllSubscriptions

**Example:** Toolkit function. No example available.

### `RetrieveOnlinePagesById`

```java
public static Table RetrieveOnlinePagesById(int rtp_defn_id) throws OException
```

Retrieves online pages for a given RTPE definition id. If rtp_defn_id = 0, it returns pages for all RTPE Definitions.

**Parameters**
- rtp_defn_id - RTPE definition id

**Returns:** Table that contains the retrieved online pages information.

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** NTK_RTPCLIENT_RetrieveOnlinePagesById

**Example:** Toolkit function. No example available.

### `RetrieveOnlinePagesByName`

```java
public static Table RetrieveOnlinePagesByName(java.lang.String rtp_defn_name) throws OException
```

Retrieves online pages for a given RTPE definition name. If rtp_defn_name = NULL, it returns pages for all RTPE Definitions.

**Parameters**
- rtp_defn_name - RTPE definition name

**Returns:** return Table that contains the retrieved online pages.

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** NTK_RTPCLIENT_RetrieveOnlinePagesByName

**Example:** Toolkit function. No example available.

### `DrillDownDetails`

```java
public static Table DrillDownDetails(int page_handle, int row, int col) throws OException
```

Retrieve drill down details for a given page/row/col.

**Parameters**
- page_handle - rtp page handle
- row - table row interested in
- col - table col interested in

**Returns:** A detail table - cols depend on RTPE Definition.

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** NTK_RTPCLIENT_DrillDownDetails

**Example:** Toolkit function. No example available.

### `DataServerApplyIncUpdates`

```java
public static int DataServerApplyIncUpdates( Table data_tbl, Table update_tbl, java.lang.String page_subject) throws OException
```

Apply the incremental updates to the data table.

**Parameters**
- data_tbl - rtp data table to be updated
- update_tbl - the table that holds change information
- page_subject - rtp page subject

**Returns:** 1 on success, 0 on failure.

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** NTK_RTPCLIENT_DataServer_ApplyIncUpdates

**Example:** Toolkit function. No example available.

### `DataServerCreateArgTable`

```java
public static int DataServerCreateArgTable( Table argt, int rtp_defn_id) throws OException
```

Initialize rtp definition information to the argt.

**Parameters**
- argt - A valid argt table
- rtp_defn_id - A valid rtp definition id

**Returns:** 1 on success, 0 on failure.

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** NTK_RTPCLIENT_DataServer_CreateArgTable

**Example:** Toolkit function. No example available.

### `DataServerRefreshBatch`

```java
public static int DataServerRefreshBatch(int rtp_defn_id, int engine_id, int query_id) throws OException
```

Refresh the batch data for certain criteria info.

**Parameters**
- rtp_defn_id - rtp definition id
- engine_id - rtp engine id
- query_id - rtp query id

**Returns:** 1 on success, 0 on failure.

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** NTK_RTPCLIENT_DataServer_RefreshBatch

**Example:** Toolkit function. No example available.

### `SendIncrementalDealsForRebatchUnsafe`

```java
public static int SendIncrementalDealsForRebatchUnsafe(int rtp_page_type, int rtp_defn_id, int engine_id, Table deal_table) throws OException
```

Send deals in to rebatch without deal filtering on. User has to make sure the deal_table passed in contains right deals.

**Parameters**
- rtp_page_type - RTPE_PAGE_TYPES enum RTPE_PAGE_TYPE_NO_DETAILS = 0, RTPE_PAGE_TYPE_WITH_DETAILS = 1, RTPE_PAGE_TYPE_POWER_PAGE = 2, RTPE_PAGE_TYPE_DATA_SERVER_PAGE = 3
- rtp_defn_id - RTPE definition id
- engine_id - rtp engine id
- deal_table - deal table sent to remote for rebatch

**Returns:** 1 on success, 0 on failure.

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** NTK_RTPE_SendIncrementalDealsForRebatchUnsafe

**Example:** Toolkit function. No example available.

## Source examples

```java
Toolkit function. No example available.
```

## Provenance

Embedded pages: `RTPClient.html`, `RTPClient_1.html`
