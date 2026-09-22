# UserCache

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class UserCache extends java.lang.Object`

The UserCache class allows a user to cache frequently accessed data by utilizing the OpenLink's Cache Engine thus limiting repeated reads from the database for the same data. This cached data can be used across different plugins, multiple plugin invocations, and across processes in a Session. This class can only cache Tables.

## Constructors

### `UserCache`

```java
public UserCache()
```

No description documented.

## Methods

### `get`

```java
public static Table get(java.lang.String string_id) throws OException
```

This method will load the table associated with a given user defined string key. When this method is called, the cache engine will first look in its local cache for the data. If the data is not there, it will ask its session's Master process for the data. The Master process will then look in its local cache for the data. If the data is still not there, it will call the plugin named USER_CACHE_Loader to retrieve the data and return it to the asking process. The Table method isTableValid}() should be called on the return value to check for a successful return from this method. PREREQUISITES: A plugin called USER_CACHE_Loader must exist that will load all possible items to be cached. See the example. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- string_id - The key associated with user defined Table.

**Throws**
- OException - This method will throw OException upon failure.

**AvsFunction:** USER_CACHE_Get

**Example:** import com.olf.openjvs.*; public class USER_CACHE_Loader implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argTable = context.getArgumentsTable(); Table returnTable = context.getReturnTable(); if (argTable.getString(1, 1).equals("A")){ DBase.runSql("select * from ab_tran"); DBase.createTableOfQueryResults(returnTable); } else if (argTable.getString(1, 1).equals("B")){ DBase.runSql("select * from states"); DBase.createTableOfQueryResults(returnTable); } else { throw new OException("Invalid value passed to the UserCache loader."); // Either of the following could have been used. // UserCache.setError(OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(), "Invalid value passed to the UserCache loader."); // Util.exitFail("Invalid value passed to the UserCache loader."); } } } import com.olf.openjvs.*; public class UserCacheExample implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table tbl; tbl = UserCache.get("A"); if (Table.isTableValid(tbl) == 1){ tbl.viewTableForDebugging(); } else { throw new OException("Table A could not load from the user cache."); } tbl = UserCache.get("B"); if (Table.isTableValid(tbl) == 1){ tbl.viewTableForDebugging(); } else { throw new OException("Table B could not load from the user cache."); } tbl = UserCache.get("X"); if (Table.isTableValid(tbl) == 1){ tbl.viewTableForDebugging(); } else { throw new OException("Table X could not load from the user cache."); } UserCache.clear("A", "ALL"); tbl.dispose(); System.gc(); } }

### `clear`

```java
public static int clear(java.lang.String string_id, java.lang.String scope) throws OException
```

This method will clear a user Table associated with given string key across a given scope. The following scope options are available: PROCESS, SESSION, and ALL. PROCESS means this process' local cache only, SESSION means all the processes that are part of a session, and ALL means all sessions on the network for a given database. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- string_id - The key for the cache entry to be invalidated.
- scope - The scope of the invalidate action. Possible values are PROCESS, SESSION, and ALL.

**Throws**
- OException - This method will throw an OException upon failure.

**AvsFunction:** USER_CACHE_Clear

**Example:** import com.olf.openjvs.*; public class USER_CACHE_Loader implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argTable = context.getArgumentsTable(); Table returnTable = context.getReturnTable(); if (argTable.getString(1, 1).equals("A")){ DBase.runSql("select * from ab_tran"); DBase.createTableOfQueryResults(returnTable); } else if (argTable.getString(1, 1).equals("B")){ DBase.runSql("select * from states"); DBase.createTableOfQueryResults(returnTable); } else { throw new OException("Invalid value passed to the UserCache loader."); // Either of the following could have been used. // UserCache.setError(OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(), "Invalid value passed to the UserCache loader."); // Util.exitFail("Invalid value passed to the UserCache loader."); } } } import com.olf.openjvs.*; public class UserCacheExample implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table tbl; tbl = UserCache.get("A"); if (Table.isTableValid(tbl) == 1){ tbl.viewTableForDebugging(); } else { throw new OException("Table A could not load from the user cache."); } tbl = UserCache.get("B"); if (Table.isTableValid(tbl) == 1){ tbl.viewTableForDebugging(); } else { throw new OException("Table B could not load from the user cache."); } tbl = UserCache.get("X"); if (Table.isTableValid(tbl) == 1){ tbl.viewTableForDebugging(); } else { throw new OException("Table X could not load from the user cache."); } UserCache.clear("A", "ALL"); tbl.dispose(); System.gc(); } }

### `setError`

```java
public static void setError(int error_code, java.lang.String error_string) throws OException
```

This method allows the USER_CACHE_Loader plugin to set error conditions that occur so that these errors are returned back to the get method. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- error_code - The error value passed from the USER_CACHE_Loader plugin. Possible values should be the OLF_RETURN_CODE enumeration.
- error_string - The error message to be returned from the USER_CACHE_Loader plugin upon failure.

**Throws**
- OException - This method will throw and OException upon errors.

**AvsFunction:** USER_CACHE_SetError

**Example:** import com.olf.openjvs.*; public class USER_CACHE_Loader implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argTable = context.getArgumentsTable(); Table returnTable = context.getReturnTable(); if (argTable.getString(1, 1).equals("A")){ DBase.runSql("select * from ab_tran"); DBase.createTableOfQueryResults(returnTable); } else if (argTable.getString(1, 1).equals("B")){ DBase.runSql("select * from states"); DBase.createTableOfQueryResults(returnTable); } else { throw new OException("Invalid value passed to the UserCache loader."); // Either of the following could have been used. // UserCache.setError(OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(), "Invalid value passed to the UserCache loader."); // Util.exitFail("Invalid value passed to the UserCache loader."); } } } import com.olf.openjvs.*; public class UserCacheExample implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table tbl; tbl = UserCache.get("A"); if (Table.isTableValid(tbl) == 1){ tbl.viewTableForDebugging(); } else { throw new OException("Table A could not load from the user cache."); } tbl = UserCache.get("B"); if (Table.isTableValid(tbl) == 1){ tbl.viewTableForDebugging(); } else { throw new OException("Table B could not load from the user cache."); } tbl = UserCache.get("X"); if (Table.isTableValid(tbl) == 1){ tbl.viewTableForDebugging(); } else { throw new OException("Table X could not load from the user cache."); } UserCache.clear("A", "ALL"); tbl.dispose(); System.gc(); } }

## Source examples

```java
import com.olf.openjvs.*; public class USER_CACHE_Loader implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argTable = context.getArgumentsTable(); Table returnTable = context.getReturnTable(); if (argTable.getString(1, 1).equals("A")){ DBase.runSql("select * from ab_tran"); DBase.createTableOfQueryResults(returnTable); } else if (argTable.getString(1, 1).equals("B")){ DBase.runSql("select * from states"); DBase.createTableOfQueryResults(returnTable); } else { throw new OException("Invalid value passed to the UserCache loader."); // Either of the following could have been used. // UserCache.setError(OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(), "Invalid value passed to the UserCache loader."); // Util.exitFail("Invalid value passed to the UserCache loader."); } } } import com.olf.openjvs.*; public class UserCacheExample implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table tbl; tbl = UserCache.get("A"); if (Table.isTableValid(tbl) == 1){ tbl.viewTableForDebugging(); } else { throw new OException("Table A could not load from the user cache."); } tbl = UserCache.get("B"); if (Table.isTableValid(tbl) == 1){ tbl.viewTableForDebugging(); } else { throw new OException("Table B could not load from the user cache."); } tbl = UserCache.get("X"); if (Table.isTableValid(tbl) == 1){ tbl.viewTableForDebugging(); } else { throw new OException("Table X could not load from the user cache."); } UserCache.clear("A", "ALL"); tbl.dispose(); System.gc(); } }
```

## Provenance

Embedded pages: `UserCache.html`, `UserCache_1.html`
