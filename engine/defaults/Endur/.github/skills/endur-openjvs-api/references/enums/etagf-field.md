# ETAGF_FIELD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ETAGF_FIELD extends java.lang.Enum< ETAGF_FIELD >`

No class-level description documented.

## Constants

- `ETAGF_CC_LIST`
- `ETAGF_COMPOSITE_STATUS`
- `ETAGF_CONTACT_INFO_CONTACT`
- `ETAGF_CONTACT_INFO_FAX`
- `ETAGF_CONTACT_INFO_PHONE`
- `ETAGF_DELIVERY_ID`
- `ETAGF_FIELD_LAST`
- `ETAGF_FIELD_NONE`
- `ETAGF_GENERATING_CONTROL_AREA`
- `ETAGF_GMT_STARTING_PERIOD`
- `ETAGF_GMT_STOPPING_PERIOD`
- `ETAGF_INCREMENT_TYPE`
- `ETAGF_LAST_UPDATE`
- `ETAGF_LOAD_CONTROL_AREA`
- `ETAGF_LOC_STARTING_PERIOD`
- `ETAGF_LOC_STOPPING_PERIOD`
- `ETAGF_LOSS_ACCOUNTING_LOSS_FACTOR`
- `ETAGF_LOSS_ACCOUNTING_LOSS_TYPE`
- `ETAGF_LOSS_ACCOUNTING_NERC_CONTRACT`
- `ETAGF_LOSS_ACCOUNTING_ROUNDING_METHOD`
- `ETAGF_LOSS_ACCOUNTING_STARTING_TIME`
- `ETAGF_LOSS_ACCOUNTING_STOPPING_TIME`
- `ETAGF_LOSS_ACCOUNTING_TAG_CODE`
- `ETAGF_LOSS_ACCOUNTING_TRANS_PROVIDER`
- `ETAGF_MARKET_SEGMENT_MISC_INFO_TOKEN`
- `ETAGF_MARKET_SEGMENT_MISC_INFO_VALUE`
- `ETAGF_MARKET_SEGMENT_MISC_INFOS`
- `ETAGF_MARKET_SEGMENT_NERC_CONTRACT`
- `ETAGF_MARKET_SEGMENT_NERC_PRODUCT`
- `ETAGF_MARKET_SEGMENT_PSE`
- `ETAGF_MODIFIED`
- `ETAGF_NOTES`
- `ETAGF_PHYSICAL_SEGMENT_CONTROL_AREA`
- `ETAGF_PHYSICAL_SEGMENT_MISC_INFO_TOKEN`
- `ETAGF_PHYSICAL_SEGMENT_MISC_INFO_VALUE`
- `ETAGF_PHYSICAL_SEGMENT_MISC_INFOS`
- `ETAGF_PHYSICAL_SEGMENT_NERC_CONTRACT`
- `ETAGF_PHYSICAL_SEGMENT_POD_LOCATION`
- `ETAGF_PHYSICAL_SEGMENT_POR_LOCATION`
- `ETAGF_PHYSICAL_SEGMENT_PSE`
- `ETAGF_PHYSICAL_SEGMENT_SCHEDULING_ENTITIES`
- `ETAGF_PHYSICAL_SEGMENT_SCHEDULING_ENTITY_CODE`
- `ETAGF_PHYSICAL_SEGMENT_SCHEDULING_ENTITY_TYPE`
- `ETAGF_PHYSICAL_SEGMENT_SINK`
- `ETAGF_PHYSICAL_SEGMENT_SOURCE`
- `ETAGF_PHYSICAL_SEGMENT_TRANS_PROVIDER`
- `ETAGF_PROFILE_INFO_RAMP_START`
- `ETAGF_PROFILE_INFO_RAMP_STOP`
- `ETAGF_PROFILE_INFO_TIME_PERIOD`
- `ETAGF_PROFILE_TRANSMISSION_INTO`
- `ETAGF_PROFILE_TRANSMISSION_LOSS`
- `ETAGF_PROFILE_TRANSMISSION_OUTOF`
- `ETAGF_PROFILE_TRANSMISSION_POD`
- `ETAGF_PROFILE_TRANSMISSION_POR`
- `ETAGF_PROFILE_TYPE`
- `ETAGF_PSE_CONTACT_INFO_CODE`
- `ETAGF_PSE_CONTACT_INFO_CONTACT`
- `ETAGF_PSE_CONTACT_INFO_FAX`
- `ETAGF_PSE_CONTACT_INFO_PHONE`
- `ETAGF_PURCHASE_SELLING_ENTITY`
- `ETAGF_TAG_CODE`
- `ETAGF_TAG_INFO`
- `ETAGF_TEST_FLAG`
- `ETAGF_TIME_CLASSIFICATION`
- `ETAGF_TIME_ZONE`
- `ETAGF_TRANSACTION_TYPE`
- `ETAGF_TRANSMISSION_ALLOC_NERC_PRODUCT`
- `ETAGF_TRANSMISSION_ALLOC_OASIS_ID`
- `ETAGF_TRANSMISSION_ALLOC_PSE`
- `ETAGF_TRANSMISSION_ALLOC_TRANS_PROVIDER`
- `ETAGF_USER_ID`
- `ETAGF_VERSION_NUM`
- `ETAGF_WSCC_FLAG`

## Constructors

None documented.

## Methods

### `values`

```java
public static ETAGF_FIELD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ETAGF_FIELD c : ETAGF_FIELD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ETAGF_FIELD valueOf(java.lang.String name)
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
public static ETAGF_FIELD fromInt(int id)
```

No description documented.

## Source examples

```java
for (ETAGF_FIELD c : ETAGF_FIELD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ETAGF_FIELD.html`, `ETAGF_FIELD_1.html`
