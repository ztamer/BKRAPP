#import "AppDelegate.h"
#import <React/RCTBridge.h>
#import <React/RCTBundleURLProvider.h>
#import <React/RCTRootView.h>
#import <React/RCTLinkingManager.h>
#import "RNSplashScreen.h"
#import "ExpoModulesCore-Swift.h"
#import "FabMisr-Swift.h"
#import <Adjust/Adjust.h>

 
@interface AppDelegate () <RCTBridgeDelegate>
 
@property (strong, nonatomic) UIWindow *window;
 
@end
 
@implementation AppDelegate


- (BOOL)application:(UIApplication *)app openURL:(NSURL *)url options:(NSDictionary<UIApplicationOpenURLOptionsKey,id> *)options {
  return [RCTLinkingManager application:app openURL:url options:options];
}

- (BOOL)application:(UIApplication *)application continueUserActivity:(NSUserActivity *)userActivity restorationHandler:(void (^)(NSArray<id<UIUserActivityRestoring>> * _Nullable))restorationHandler {
  return [RCTLinkingManager application:application continueUserActivity:userActivity restorationHandler:restorationHandler];
}
 
- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
  // Initialize the window
  self.window = [[UIWindow alloc] initWithFrame:[UIScreen mainScreen].bounds];
  
  // Create the React Native root view directly
  RCTRootView *rootView = [[RCTRootView alloc] initWithBridge:[[RCTBridge alloc] initWithDelegate:self launchOptions:launchOptions]
                                                  moduleName:@"FabMisr"
                                           initialProperties:nil];
  
  UIViewController *rootViewController = [UIViewController new];
  rootViewController.view = rootView;
  
  // Set root view controller and make window visible
  self.window.rootViewController = rootViewController;
  [self.window makeKeyAndVisible];
  
  // Initialize Adjust SDK
  NSString *yourAppToken = @"2ehmh1hrvuyo";
  NSString *environment = ADJEnvironmentProduction;
  ADJConfig *adjustConfig = [ADJConfig configWithAppToken:yourAppToken environment:environment];
  [adjustConfig setLogLevel:ADJLogLevelVerbose]; // Enable verbose logging for debugging
  [Adjust appDidLaunch:adjustConfig];
  
  /* here */

  Dynamic *t = [Dynamic new];
   UIView *animationUIView = (UIView *)[t createAnimationViewWithRootView:rootView lottieName:@"loading"]; // change lottieName to your lottie files name
  // UIColor from hex #bbe259
  animationUIView.backgroundColor = [UIColor colorWithRed:187/255.0 green:226/255.0 blue:89/255.0 alpha:1.0];

   // register LottieSplashScreen to RNSplashScreen
   [RNSplashScreen showLottieSplash:animationUIView inRootView:rootView];

   // casting UIView type to LottieAnimationView type
   LottieAnimationView *animationView = (LottieAnimationView *) animationUIView;
  

   // play
   [t playWithAnimationView:animationView];

   // If you want the animation layout to be forced to remove when hide is called, use this code
   [RNSplashScreen setAnimationFinished:true];

  /* here */

  
  return YES;
}
 
- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge
{
  return [self bundleURL];
}
 
- (NSURL *)bundleURL
{
#if DEBUG
  return [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@".expo/.virtual-metro-entry"];
#else
  return [[NSBundle mainBundle] URLForResource:@"main" withExtension:@"jsbundle"];
#endif
}
 
@end
