# HelpUtil

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class HelpUtil extends java.lang.Object`

Utility class for loading OpenLink help. This class is meant for OpenLink internal use only.

## Constructors

### `HelpUtil`

```java
public HelpUtil()
```

No description documented.

## Methods

### `loadHelp`

```java
public static int loadHelp(int win_enum) throws OException
```

No description documented.

**Throws**
- OException

### `loadHelp`

```java
public static int loadHelp(int win_enum, java.lang.String win_title) throws OException
```

No description documented.

**Throws**
- OException

### `loadHelp`

```java
public static int loadHelp(int win_enum, java.lang.String win_title, java.lang.String tag) throws OException
```

Loads the help browser for the specified window identifier. This method is meant for OpenLink internal use only. Use of this method will not be supported and is likely to be changed or deprecated in the future. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- win_enum - The window identifier. See the 'display_object_list' database table for a valid identifier.
- win_title - The window title (ignored)
- tag - The tag (ignored)

**Returns:** OLF_RETURN_SUCCEED on success; other OLF_RETURN_CODE on failure

**Throws**
- OException - OException may be thrown on failure

**AvsFunction:** load_olf_help

## Source examples

No source example documented.

## Provenance

Embedded pages: `HelpUtil.html`, `HelpUtil_1.html`
