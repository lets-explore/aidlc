# SCRIPT_SUBCATEGORY_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum SCRIPT_SUBCATEGORY_ENUM extends java.lang.Enum< SCRIPT_SUBCATEGORY_ENUM >`

No class-level description documented.

## Constants

- `END_FND_SCRIPT_SUBCAT_ENUMS`
- `SCRIPT_SUBCAT_BUYOUT_PROCEEDS_CALC`
- `SCRIPT_SUBCAT_CONNEX_EXCEPTION`
- `SCRIPT_SUBCAT_CONNEX_MAPPING`
- `SCRIPT_SUBCAT_CONNEX_METHOD`
- `SCRIPT_SUBCAT_CONNEX_POST_PROCESS`
- `SCRIPT_SUBCAT_CONNEX_PRE_PROCESS`
- `SCRIPT_SUBCAT_CONNEX_VALIDATE`
- `SCRIPT_SUBCAT_CREDIT_RISK_INQUIRY`
- `SCRIPT_SUBCAT_CREDIT_RISK_PARTY_INQUIRY`
- `SCRIPT_SUBCAT_EVENT_NOTIFICATION_DISPLAY_STRING`
- `SCRIPT_SUBCAT_EVENT_NOTIFICATION_ENDEDIT`
- `SCRIPT_SUBCAT_EVENT_NOTIFICATION_FIELD_NOT_APPLICABLE`
- `SCRIPT_SUBCAT_EVENT_NOTIFICATION_FIELD_READ_ONLY`
- `SCRIPT_SUBCAT_EVENT_NOTIFICATION_PROCESS_SELECTION`
- `SCRIPT_SUBCAT_EVENT_NOTIFICATION_VALIDATION_LIST`
- `SCRIPT_SUBCAT_FIELD_NOTIFICATION_STARTUP`
- `SCRIPT_SUBCAT_FIELD_NOTIFICATION_TRAN_CHANGE`
- `SCRIPT_SUBCAT_FIELD_NOTIFICATION_TRANFIELD_CHANGE`
- `SCRIPT_SUBCAT_NONE`
- `SCRIPT_SUBCAT_NOVATION_FEE_CALC`
- `SCRIPT_SUBCAT_PWR_SCHED_QUERY_SCRIPTS_DELIVERY`
- `SCRIPT_SUBCAT_PWR_SCHED_QUERY_SCRIPTS_DELIVERY_MGMT`
- `SCRIPT_SUBCAT_PWR_SCHED_QUERY_SCRIPTS_PROPOSED_DELIVERY`
- `SCRIPT_SUBCAT_PWR_SCHED_QUERY_SCRIPTS_TRANSACTIONS`
- `SCRIPT_SUBCAT_REPO_FACE_VALUE`
- `SCRIPT_SUBCAT_REPO_HAIRCUT`
- `SCRIPT_SUBCAT_RTPE`
- `SCRIPT_SUBCAT_RTPE_INCREMENTAL`
- `SCRIPT_SUBCAT_RTPE_PAGE_NO_DETAILS`
- `SCRIPT_SUBCAT_RTPE_PAGE_WITH_DETAILS`
- `SCRIPT_SUBCAT_TPM_TASK_ACCEPT`
- `SCRIPT_SUBCAT_TPM_TASK_COMPLETE`
- `SCRIPT_SUBCAT_USER_DATA_WORKSHEET_EDIT`
- `SCRIPT_SUBCAT_USER_DATA_WORKSHEET_RETRIEVE`
- `SCRIPT_SUBCAT_USER_DATA_WORKSHEET_SAVE`

## Constructors

None documented.

## Methods

### `values`

```java
public static SCRIPT_SUBCATEGORY_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (SCRIPT_SUBCATEGORY_ENUM c : SCRIPT_SUBCATEGORY_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static SCRIPT_SUBCATEGORY_ENUM valueOf(java.lang.String name)
```

Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters**
- name - the name of the enum constant to be returned.

**Returns:** the enum constant with the specified name

**Throws**
- java.lang.IllegalArgumentException - if this enum type has no constant with the specified name
- java.lang.NullPointerException - if the argument is null

### `toInt`

```java
public final int toInt()
```

No description documented.

### `jvsValue`

```java
@Deprecated public final int jvsValue()
```

Deprecated.

### `fromInt`

```java
public static SCRIPT_SUBCATEGORY_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (SCRIPT_SUBCATEGORY_ENUM c : SCRIPT_SUBCATEGORY_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `SCRIPT_SUBCATEGORY_ENUM.html`, `SCRIPT_SUBCATEGORY_ENUM_1.html`
